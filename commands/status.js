/**
 * Status Command - Shows bot status and uptime
 * Usage: !status
 */
const startTime = Date.now();

export default {
  name: 'status',
  description: 'Show bot status',
  usage: '!status',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    const uptime = Math.floor((Date.now() - startTime) / 1000);
    
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = uptime % 60;
    
    const statusText = `
🤖 *BOT STATUS*

✅ Status: Online
🔋 Battery: 100%
📡 Connection: Stable
⚡ Response: Active

⏱️ *UPTIME*
Days: ${days}
Hours: ${hours}
Minutes: ${minutes}
Seconds: ${seconds}

🎯 Bot: LUCID MD
👤 Owner: T20_STARBOY
📦 Version: 1.0.0
    `.trim();
    
    await sock.sendMessage(from, { 
      text: statusText 
    });
  }
};
