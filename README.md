# 🤖 LUCID MD - WhatsApp Bot

A production-ready WhatsApp bot built with **Baileys v5** and **Node.js** with complete session management, auto-reconnect, and anti-crash systems.

**Bot by:** T20_STARBOY

---

## 📋 Features

- ✅ **Baileys v5** - Latest WhatsApp API
- ✅ **Session Management** - Base64 encoded session auto-loading
- ✅ **Command Handler** - Modular command system
- ✅ **Auto-Reconnect** - Automatic reconnection on disconnect
- ✅ **Anti-Crash** - Error handling and graceful degradation
- ✅ **Multi-Platform** - Works on Replit, Heroku, Railway, Render, and VPS
- ✅ **ES Modules** - Modern JavaScript support
- ✅ **Production-Ready** - Clean, stable, tested code

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** or **yarn**

### Installation

1. **Clone or download the project**

```bash
cd "T20 bot"
```

2. **Install dependencies**

```bash
npm install
```

3. **Get your session**

You need a WhatsApp session encoded in Base64. Follow these steps:

- Use a tool like [Baileys Session Generator](https://github.com/WhiskeySockets/Baileys) to generate your session
- Encode the session JSON to Base64
- Copy the Base64 string

4. **Add session to `session_id.txt`**

Open `session_id.txt` and replace:

```
PASTE_YOUR_BASE64_SESSION_HERE
```

With your actual Base64 encoded session string.

5. **Start the bot**

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

---

## 📁 Project Structure

```
T20 bot/
├── index.js                  # Main entry point
├── package.json              # Dependencies and scripts
├── session_id.txt            # Base64 encoded session (DO NOT COMMIT)
├── Procfile                  # Heroku deployment
├── README.md                 # This file
│
├── auth_info/                # Auto-created session folder
│   └── creds.json            # Decoded session (auto-created)
│
├── commands/                 # Bot commands
│   ├── ping.js              # Ping command
│   ├── menu.js              # Menu command
│   ├── help.js              # Help command
│   ├── info.js              # Bot info command
│   └── owner.js             # Owner info (admin only)
│
└── lib/                      # Core utilities
    ├── commandHandler.js    # Command loading system
    ├── sessionHandler.js    # Session management
    ├── logger.js            # Logging utility
    ├── config.js            # Configuration
    └── errorHandler.js      # Error handling
```

---

## 📝 Available Commands

### General Commands

| Command | Description | Usage |
|---------|-------------|-------|
| `!ping` | Check if bot is online | `!ping` |
| `!menu` | Display all commands | `!menu` |
| `!help` | Show help information | `!help` |
| `!info` | Bot information | `!info` |
| `!owner` | Owner info (admin only) | `!owner` |

---

## 🔧 Creating Custom Commands

All commands go in the `commands/` folder. Here's the command template:

```javascript
/**
 * Command Name - Description
 * Usage: !command
 */
export default {
  name: 'command',
  description: 'Command description',
  usage: '!command [options]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    // Command logic here
    
    await sock.sendMessage(from, { 
      text: 'Response text' 
    });
  }
};
```

### Command Parameters

- `sock` - Baileys socket instance
- `message` - WhatsApp message object
- `args` - Command arguments (array)
- `ownerNumber` - Bot owner's WhatsApp number
- `isOwner` - Boolean, whether sender is owner
- `isGroup` - Boolean, whether message is from group

### Example: Simple Echo Command

```javascript
export default {
  name: 'echo',
  description: 'Echo user message',
  usage: '!echo [text]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    const text = args.slice(1).join(' ') || 'No text provided';
    
    await sock.sendMessage(from, { 
      text: `📢 ${text}` 
    });
  }
};
```

---

## 🌐 Deployment

### Heroku

1. Push to GitHub
2. Connect GitHub to Heroku
3. Add `session_id.txt` as a Config Var:
   - Key: `SESSION_ID`
   - Value: Your Base64 session

4. Deploy!

### Railway

1. Connect your GitHub repo
2. Add environment variable `SESSION_ID` with your Base64 session
3. Deploy!

### Render

1. Create new Web Service
2. Connect GitHub repo
3. Set environment variable `SESSION_ID`
4. Deploy!

### Replit

1. Create new Replit project from this repo
2. Create `session_id.txt` with your Base64 session
3. Click Run!

### VPS

1. SSH into your VPS
2. Clone the repo
3. Install Node.js 18+
4. Run `npm install`
5. Add your `session_id.txt`
6. Use PM2: `pm2 start index.js --name "lucid-md"`

---

## 📊 Session Management

### Getting a Session

1. **Using Baileys Session Generator:**
   ```bash
   npm i -g whatsapp-baileys-session
   ```

2. **Manual Method:**
   - Use Baileys' QR scanning
   - Export the auth folder
   - Convert to Base64

### Encoding Session to Base64

```bash
# Linux/Mac
cat auth_info/creds.json | base64 > session_id.txt

# Windows PowerShell
[Convert]::ToBase64String([System.IO.File]::ReadAllBytes('auth_info/creds.json')) | Out-File session_id.txt
```

---

## 🛡️ Security Notes

- **NEVER** commit `session_id.txt` to Git
- **NEVER** share your Base64 session publicly
- Keep your `.gitignore` updated:
  ```
  session_id.txt
  auth_info/
  node_modules/
  .env
  ```

---

## 🐛 Troubleshooting

### Bot won't connect
- Ensure `session_id.txt` exists and has a valid Base64 session
- Check if `auth_info/` folder was created with `creds.json`
- Verify Node.js version: `node -v` (must be 18+)

### Commands not loading
- Check command file names end with `.js`
- Verify command exports default object with `name` and `execute`
- Check console for load errors

### Session expired
- Generate a new session
- Update `session_id.txt`
- Restart the bot

### Bot crashes
- Check logs for error messages
- Ensure all dependencies installed: `npm install`
- Try running in development mode: `npm run dev`

---

## 📦 Dependencies

```json
{
  "@whiskeysockets/baileys": "^6.5.0",
  "pino": "^8.17.2",
  "pino-pretty": "^10.3.1",
  "chalk": "^5.3.0",
  "dotenv": "^16.3.1",
  "express": "^4.18.2"
}
```

---

## 📝 Log Output

When running, you'll see:

```
════════════════════════════════════
   🤖 LUCID MD - WhatsApp Bot v1.0
   By: T20_STARBOY
════════════════════════════════════

✅ Session loaded successfully!
✅ Owner Number: 1234567890
📂 Loading commands...
✅ Loaded command: ping
✅ Loaded command: menu
✅ Loaded command: help
✅ Loaded command: info
✅ Loaded command: owner
🔗 Connecting to WhatsApp...
🎉 LUCID MD by T20_STARBOY connected successfully!
```

---

## 🎯 Next Steps

1. Generate and add your session to `session_id.txt`
2. Install dependencies: `npm install`
3. Start the bot: `npm start`
4. Test commands: `!ping`, `!menu`
5. Create custom commands in `commands/` folder
6. Deploy to your favorite platform

---

## 📄 License

MIT License - Feel free to modify and distribute

---

## 👨‍💻 Bot Creator

**T20_STARBOY**

For support or suggestions, contact the bot owner.

---

## 🎉 Enjoy!

Your LUCID MD bot is ready to go! Happy coding! 🚀

Made with ❤️ by T20_STARBOY
