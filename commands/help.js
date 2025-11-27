/**
 * Help Command - Alias for menu
 * Usage: !help
 */
export default {
  name: 'help',
  description: 'Display help menu',
  usage: '!help',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    const helpText = `
╔═══════════════════════════════════════╗
║  📖 *LUCID MD - HELP*  📖            ║
╚═══════════════════════════════════════╝

*What is LUCID MD?*
LUCID MD is a WhatsApp bot built with Baileys that provides various useful commands and features.

*How to use commands?*
All commands start with the *!* prefix
Example: !ping, !menu, !info

*Command Structure:*
!command [options]

*Available Commands:*
• !ping - Check bot status
• !menu - Full command menu
• !help - This help message
• !info - Bot information
• !owner - Owner details (admin only)

*Need Help?*
For more information, contact the bot owner: T20_STARBOY

🎯 Type !menu to see all available commands
    `;
    
    await sock.sendMessage(from, { 
      text: helpText 
    });
  }
};
