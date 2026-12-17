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
    <img src="https://cdn.simpleicons.org/heroku/FFFFFF" width="18" height="18" alt="Heroku logo"> <img src="https://img.shields.io/badge/HEROKU_DEPLOY-5A1BA9?style=for-the-badge&logo=heroku&logoColor=white" alt="Heroku Deploy">
  </a>
  <a href="https://app.koyeb.com/deploy?type=git&repository=github.com/tysavage163/Savage-Tech&branch=main">
    <img src="https://img.shields.io/badge/KOYEB_DEPLOY-2D7D3A?style=for-the-badge&logo=koyeb&logoColor=white" alt="Koyeb Deploy">
  </a>
  <a href="https://railway.com/new">
    <img src="https://img.shields.io/badge/RAILWAY_DEPLOY-000000?style=for-the-badge&logo=railway&logoColor=white" alt="Deploy on Railway">
  </a>
  <a href="https://katabump.com">
    <img src="https://katabump.com/assets/images/logo-icon-crop.svg" width="18" height="18" alt="Katabump logo"> <img src="https://img.shields.io/badge/KATABUMP_DEPLOY-E85D04?style=for-the-badge" alt="Katabump Deploy">
  </a>
</p>
<p align="center">
  <a href="https://bot-hosting.net">
    <img src="https://bot-hosting.net/favicon.ico" width="18" height="18" alt="Bot Hosting Net logo"> <img src="https://img.shields.io/badge/BOT_HOSTING_NET_DEPLOY-2878C8?style=for-the-badge" alt="Bot-Hosting.net Deploy">
  </a>
</p>

---

### 🎥 SΛVΛGΞ-TECH TUTORIALS

<p align="center">
  <a href="https://youtube.com/shorts/Bcb_AF5XPXc">
    <img src="https://img.shields.io/badge/WHATSAPP_PAIRING-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="WhatsApp Pairing Tutorial">
  </a>
</p>
<p align="center">
  <a href="https://youtu.be/ZEvkQWrdoGQ">
    <img src="https://img.shields.io/badge/BOT_HOSTING_NET-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Bot Hosting Net Tutorial">
  </a>
  <a href="https://youtu.be/OoYrrsey8ko">
    <img src="https://img.shields.io/badge/KATABUMP-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Katabump Tutorial">
  </a>
</p>
<p align="center">
  <a href="https://youtu.be/5njKEgMU_2Q">
    <img src="https://img.shields.io/badge/RENDER-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Render Tutorial">
  </a>
  <a href="https://youtu.be/TUQUN2R_K0g">
    <img src="https://img.shields.io/badge/RAILWAY-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Railway Tutorial">
  </a>
</p>

> **Tip:** Complete the WhatsApp pairing tutorial first, then choose a hosting tutorial for your preferred platform.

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

### 📱 RUN SΛVΛGΞ-TECH ON TERMUX

You can install and run SΛVΛGΞ-TECH directly on Android using Termux. No root access is required.

**Requirements**
- Install Termux from a trusted source such as F-Droid or the official Termux GitHub releases.
- Node.js **20.19.0 or newer**.
- A stable internet connection.

**1. Update Termux and install the required tools**

Open Termux and run:

```bash
pkg update && pkg upgrade -y
pkg install git nodejs -y
```

**2. Check Node.js and npm versions**

```bash
node --version
npm --version
```

Make sure Node.js is **v20.19.0 or newer**.

**3. Clone the repository and enter the project folder**

```bash
git clone https://github.com/tysavage163/Savage-Tech.git
cd Savage-Tech
```

**4. Install the bot's dependencies**

```bash
npm install
```

Wait for the installation to finish.

**5. Start SΛVΛGΞ-TECH**

```bash
node index.js
```

**Important: Choose how you want to connect**

When the bot starts without saved session credentials, it displays this menu:

```text
1. Pair with Phone Number
2. Authenticate via Session ID
```

You can choose either option:

**Option 1 — Pair with Phone Number**
1. Type `1` and press Enter.
2. Enter the phone number of the WhatsApp account you want to link, then press Enter.
3. Wait for Savage Tech to generate a pairing code, then copy the code.
4. On that WhatsApp account, open **Settings → Linked Devices → Link a Device → Link with phone number instead**.
5. Enter the pairing code. After WhatsApp successfully links the device, return to Termux; Savage Tech will continue connecting and start up.

**Option 2 — Authenticate via Session ID**
1. Type `2` and press Enter.
2. When prompted, paste your valid Savage Tech session ID and press Enter.
3. Savage Tech will authenticate with that session and continue starting.

**The startup command is always:**
```bash
node index.js
```

Keep pairing codes and session IDs private. Never show them in your tutorial recording or share them with anyone. Only pair a WhatsApp account you own or are authorized to manage.

**To start the bot again later**, open Termux, return to the project directory, and run the startup command:

```bash
cd Savage-Tech
node index.js
```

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
