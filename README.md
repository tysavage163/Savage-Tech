# ⛓ SΛVΛGΞ-TECH ☢

<p align="center">
  <img src="https://files.catbox.moe/7ipa9d.jpg" width="300" alt="SΛVΛGΞ-TECH">
</p>

<p align="center">
  <a href="https://github.com/tysavage163/Savage-Tech">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=30&pause=1000&color=00FFFF&center=true&vCenter=true&width=900&height=100&lines=A+Baileys+multi-device+WhatsApp+bot;Created+by+Spencer;inspired+by+Meryl;Now+deployable+on+all+platforms;pair...;deploy...;enjoy...;a+masterpiece+in+creation" alt="Typing SVG" />
  </a>
</p>

---

### 📂 FORK SΛVΛGΞ-TECH
<p align="center">
  <a href="https://github.com/tysavage163/Savage-Tech/fork">
    <img src="https://img.shields.io/badge/FORK_REPO-4A00E0?style=for-the-badge&logo=github&logoColor=white" alt="Fork Repo">
  </a>
</p>

---

### 🚀 DEPLOY SΛVΛGΞ-TECH
<p align="center">
  <a href="https://dashboard.render.com/web/new">
    <img src="https://img.shields.io/badge/RENDER_DEPLOY-0A6EBD?style=for-the-badge&logo=render&logoColor=white" alt="Render Deploy">
  </a>
  <a href="https://heroku.com/deploy?template=https://github.com/tysavage163/Savage-Tech">
    <img src="https://img.shields.io/badge/HEROKU_DEPLOY-7C2AE8?style=for-the-badge&logo=heroku&logoColor=white" alt="Heroku Deploy">
  </a>
  <a href="https://app.koyeb.com/deploy?type=git&repository=github.com/tysavage163/Savage-Tech&branch=main">
    <img src="https://img.shields.io/badge/KOYEB_DEPLOY-2D7D3A?style=for-the-badge&logo=koyeb&logoColor=white" alt="Koyeb Deploy">
  </a>
  <a href="https://katabump.com">
    <img src="https://img.shields.io/badge/🚀_KATABUMP_DEPLOY-E85D04?style=for-the-badge&logo=rocket&logoColor=white" alt="Katabump Deploy">
  </a>
</p>
<p align="center">
  <a href="https://bot-hosting.net">
    <img src="https://img.shields.io/badge/DEPLOY_ON_BOT‑HOSTING.NET-000000?style=for-the-badge&logo=server&logoColor=white" alt="Bot-Hosting.net Deploy">
  </a>
</p>

---

> **📌 Important Deployment Note for Panel Users (e.g., Pterodactyl, CTGP, etc.)**  
> When deploying on a game panel or similar environment, the bot will attempt to create the `.env` file automatically upon first start.  
> **Follow these two simple steps:**  
> 1. **Start the bot once.** It will generate a blank `.env` file and then **stop gracefully** (this is expected).  
> 2. **Open the `.env` file** (located in the bot's root directory) and paste your session ID like this:  
>    `SESSION_ID=your_base64_session_here`  
>    *You can obtain a session ID from the pairing buttons below.*  
> 3. **Restart the bot.** It will now read the session and connect to WhatsApp.  
> 
> *If you skip step 2, the bot will keep stopping after each start because it waits for a valid session. No worries – just follow the two steps and you're good to go!* ✅

---

### 🔑 SESSION PAIRING
<p align="center">
  <a href="https://savage-tech-pair-1.onrender.com">
    <img src="https://img.shields.io/badge/PAIR_CODE_1-0D3B66?style=for-the-badge&logo=connection&logoColor=white" alt="Pair 1">
  </a>
</p>
<p align="center">
  <a href="https://savage-tech-pair-zgom.onrender.com">
    <img src="https://img.shields.io/badge/PAIR_CODE_2-1A5F7A?style=for-the-badge&logo=connection&logoColor=white" alt="Pair 2">
  </a>
</p>

---

### 📦 SΛVΛGΞ-TECH ZIP
<p align="center">
  <a href="https://github.com/tysavage163/Savage-Tech/archive/refs/heads/main.zip">
    <img src="https://img.shields.io/badge/DOWNLOAD_ZIP-006D77?style=for-the-badge&logo=github&logoColor=white" alt="Download Zip">
  </a>
</p>

---

### 🔗 JOIN OUR CHANNEL
<p align="center">
  <a href="https://whatsapp.com/channel/0029VbCuEBJEAKWOWVH3G21e">
    <img src="https://img.shields.io/badge/Join_WhatsApp_Channel-008000?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Join WhatsApp Channel"/>
  </a>
</p>

---

### 👤 CONTACT DEVELOPER
<p align="center">
  <a href="https://wa.me/254105397996">
    <img src="https://img.shields.io/badge/CONTACT_DEVELOPER-6A4C93?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Contact Developer">
  </a>
</p>
<p align="center">
  <a href="https://t.me/Savagemystique">
    <img src="https://img.shields.io/badge/CONTACT_TELEGRAM-0088CC?style=for-the-badge&logo=telegram&logoColor=white" alt="Contact Telegram">
  </a>
</p>

---

<p align="center">
  <a href="https://github.com/tysavage163/Savage-Tech">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=26&pause=1500&color=00FFFF&center=true&vCenter=true&width=800&height=80&lines=Keep+it+simple,+make+it+powerful." alt="Typing SVG" />
  </a>
</p>


## SAVAGE PULSE integration

The bot can automatically register its WhatsApp account profile name in the SAVAGE PULSE monitoring dashboard. Configure these environment variables on the bot's hosting service:

- `SAVAGE_PULSE_URL`: public URL of the SAVAGE PULSE service.
- `SAVAGE_PULSE_ADMIN_KEY`: same value as SAVAGE PULSE's `PULSE_ADMIN_KEY`.
- `SAVAGE_PULSE_APP_URL`: optional public root URL of this bot service. Render, Koyeb, Railway, Fly, and Heroku public-domain variables are detected when available.

The bridge reads the WhatsApp profile name from the same Baileys account/contact fields used by the bot's existing push-name resolver. It reports the name when the account connects and when account/contact identity updates. A stable source identifier prevents reconnects from creating duplicate dashboard entries.
