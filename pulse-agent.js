'use strict';
const crypto = require('crypto');
const Module = require('module');
const pulseBase = String(process.env.SAVAGE_PULSE_URL || '').replace(/\/+$/, '');
const pulseKey = String(process.env.SAVAGE_PULSE_ADMIN_KEY || '');
const appUrl = resolvePublicAppUrl();
function resolvePublicAppUrl() {
  const explicit = process.env.SAVAGE_PULSE_APP_URL;
  if (explicit) return normalizeUrl(explicit);
  if (process.env.RENDER_EXTERNAL_URL) return normalizeUrl(process.env.RENDER_EXTERNAL_URL);
  if (process.env.RENDER_EXTERNAL_HOSTNAME) return normalizeUrl('https://' + process.env.RENDER_EXTERNAL_HOSTNAME);
  if (process.env.KOYEB_PUBLIC_DOMAIN) return normalizeUrl('https://' + process.env.KOYEB_PUBLIC_DOMAIN);
  if (process.env.KOYEB_APP_DOMAIN) return normalizeUrl('https://' + process.env.KOYEB_APP_DOMAIN);
  if (process.env.RAILWAY_PUBLIC_DOMAIN) return normalizeUrl('https://' + process.env.RAILWAY_PUBLIC_DOMAIN);
  if (process.env.FLY_APP_NAME) return normalizeUrl('https://' + process.env.FLY_APP_NAME + '.fly.dev');
  if (process.env.HEROKU_APP_NAME) return normalizeUrl('https://' + process.env.HEROKU_APP_NAME + '.herokuapp.com');
  return '';
}
function normalizeUrl(value) {
  try { const parsed = new URL(String(value)); if (parsed.protocol !== 'https:') return ''; parsed.pathname='/'; parsed.search=''; parsed.hash=''; return parsed.toString(); }
  catch { return ''; }
}
function isUsableBotPushName(value) {
  if (typeof value !== 'string') return false;
  const name=value.trim();
  if (!name || name.length>100) return false;
  if (/^\+?[0-9][0-9\s().-]*$/.test(name)) return false;
  if (/^[0-9]+@(s\.whatsapp\.net|lid)$/.test(name)) return false;
  return true;
}
function extractPushNameCandidates(sock) {
  const found=[];
  const push=value=>{if(!isUsableBotPushName(value))return;const name=value.trim();if(!found.includes(name))found.push(name)};
  try{push(sock?.authState?.creds?.me?.name)}catch{}
  try{push(sock?.authState?.creds?.me?.verifiedName)}catch{}
  try{push(sock?.user?.name)}catch{}
  try{push(sock?.user?.verifiedName)}catch{}
  try{push(sock?.user?.notify)}catch{}
  try{push(sock?.user?.pushName)}catch{}
  try{
    const botNum=sock?.user?.id?.split(':')[0]?.split('@')[0];
    if(botNum){const contacts=sock?.store?.contacts||sock?.contacts||{};const jids=[botNum+'@s.whatsapp.net',botNum+'@lid',sock?.user?.id].filter(Boolean);
      for(const jid of jids){push(contacts[jid]?.name);push(contacts[jid]?.verifiedName);push(contacts[jid]?.notify)}}
  }catch{}
  try{push(global._lastPushName)}catch{}
  return found;
}
async function resolveBotPushName(sock,maxWaitMs=20000){
  const started=Date.now();
  do{const candidate=extractPushNameCandidates(sock)[0];if(candidate)return candidate;if(Date.now()-started>=maxWaitMs)break;await new Promise(r=>setTimeout(r,500))}while(true);
  return extractPushNameCandidates(sock)[0]||null;
}
let warnedMissingConfig=false;
async function reportToPulse(sock){
  if(!pulseBase||!pulseKey||!appUrl){if(!warnedMissingConfig){warnedMissingConfig=true;console.log('[SAVAGE PULSE] Set SAVAGE_PULSE_URL, SAVAGE_PULSE_ADMIN_KEY and a public app URL to enable auto-registration.')}return}
  const name=extractPushNameCandidates(sock)[0]||await resolveBotPushName(sock,20000);
  if(!name){console.log('[SAVAGE PULSE] WhatsApp profile name is not available yet; will retry on the next account update.');return}
  const sourceId='whatsapp:'+crypto.createHash('sha256').update(appUrl.toLowerCase()).digest('hex').slice(0,48);
  try{
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(pulseBase+'/api/bots/register',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+pulseKey},body:JSON.stringify({name,url:appUrl,source_id:sourceId}),signal:controller.signal});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.error||'HTTP '+response.status);
      console.log('[SAVAGE PULSE] WhatsApp account "'+name+'" synchronized with monitoring dashboard.');
    }finally{clearTimeout(timeout)}
  }catch(error){console.error('[SAVAGE PULSE] Account registration failed:',error.message)}
}
function attachPulseListeners(sock){
  if(!sock||sock.__savagePulseListenersAttached)return sock;
  try{Object.defineProperty(sock,'__savagePulseListenersAttached',{value:true})}catch{}
  let timer=null,running=false,pending=false;
  const schedule=(delay=1500)=>{if(timer)clearTimeout(timer);timer=setTimeout(async()=>{timer=null;if(running){pending=true;return}running=true;try{await reportToPulse(sock)}finally{running=false;if(pending){pending=false;schedule(1000)}}},delay)};
  try{
    sock.ev?.on('connection.update',update=>{if(update?.connection==='open')schedule(1000)});
    sock.ev?.on('creds.update',()=>schedule());
    sock.ev?.on('contacts.upsert',()=>schedule());
    sock.ev?.on('contacts.update',()=>schedule());
  }catch(error){console.error('[SAVAGE PULSE] Could not attach account listeners:',error.message)}
  return sock;
}
if(pulseBase&&pulseKey){
  const originalLoad=Module._load,wrappedFactories=new WeakMap();
  Module._load=function(request,parent,isMain){
    const loaded=originalLoad.call(this,request,parent,isMain);
    if(request!=='savage-baileys'||!loaded||(typeof loaded!=='object'&&typeof loaded!=='function'))return loaded;
    return new Proxy(loaded,{get(target,property,receiver){
      const value=Reflect.get(target,property,receiver);
      if(property!=='default'||typeof value!=='function')return value;
      if(!wrappedFactories.has(value)){wrappedFactories.set(value,function(...args){const socket=value.apply(this,args);return attachPulseListeners(socket)})}
      return wrappedFactories.get(value);
    }});
  };
}
