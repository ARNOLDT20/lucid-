/**
 * Owner Command - Display owner information (Admin Only)
 * Usage: !owner
 */
export default {
  name: 'owner',
  description: 'Get owner information (Admin Only)',
  usage: '!owner',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (!isOwner) {
      await sock.sendMessage(from, { 
        text: '❌ *This command is for the owner only!*' 
      });
      return;
    }
    
    const ownerText = `
╔═══════════════════════════════════════╗
║  👑 *OWNER INFORMATION*  👑         ║
╚═══════════════════════════════════════╝

👤 *Owner Name:* T20_STARBOY
📞 *Owner Number:* +${ownerNumber}

🔐 *Access Level:* ADMIN
🎖️ *Status:* BOT OWNER
⭐ *Privileges:* Full Access

*Your Commands:*
• !ping - Check status
• !menu - View commands
• !info - Bot info
• !owner - This message

Welcome back, Admin! 👑
    `;
    
    await sock.sendMessage(from, { 
      text: ownerText 
    });
  }
};
