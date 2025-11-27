/**
 * Info Command - Display bot information
 * Usage: !info
 */
export default {
  name: 'info',
  description: 'Get bot information',
  usage: '!info',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    const infoText = `
╔═══════════════════════════════════════╗
║  ℹ️ *BOT INFORMATION*  ℹ️            ║
╚═══════════════════════════════════════╝

🤖 *Bot Name:* LUCID MD
👤 *Owner:* T20_STARBOY
📱 *Platform:* WhatsApp
🔧 *Framework:* Baileys v5
⚙️ *Runtime:* Node.js
📦 *Version:* 1.0.0

*Features:*
✅ Auto-reconnect
✅ Anti-crash system
✅ Command handler
✅ Multi-device support
✅ Production-ready
✅ Deployment ready

*Supported Platforms:*
• Replit
• Heroku
• Railway
• Render
• VPS

*Status:* 🟢 Online and Active
*Uptime:* Active

For commands, type: !menu

Made with ❤️ by T20_STARBOY
    `;
    
    await sock.sendMessage(from, { 
      text: infoText 
    });
  }
};
