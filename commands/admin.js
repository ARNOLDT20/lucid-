/**
 * Admin Command - Admin-only utilities
 * Usage: !admin [action]
 */
export default {
  name: 'admin',
  description: 'Admin utilities (owner only)',
  usage: '!admin [stats|info|broadcast]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (!isOwner) {
      await sock.sendMessage(from, { 
        text: '❌ This command is for the owner only!' 
      });
      return;
    }
    
    const action = args[1]?.toLowerCase() || 'info';
    
    switch(action) {
      case 'info':
        const infoText = `
👑 *ADMIN PANEL*

Owner Number: ${ownerNumber}
Status: ✅ Online
Version: 1.0.0
Bot: LUCID MD

Actions:
!admin stats - System stats
!admin info - This message
        `.trim();
        await sock.sendMessage(from, { text: infoText });
        break;
        
      case 'stats':
        const uptime = process.uptime();
        const uptimeHours = Math.floor(uptime / 3600);
        const statsText = `
📊 *SYSTEM STATISTICS*

Uptime: ${uptimeHours} hours
Memory Usage: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB
Node Version: ${process.version}
Platform: ${process.platform}
        `.trim();
        await sock.sendMessage(from, { text: statsText });
        break;
        
      default:
        await sock.sendMessage(from, { 
          text: '❌ Unknown action. Use: !admin info or !admin stats' 
        });
    }
  }
};
