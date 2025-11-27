/**
 * Support Command - Support and help
 * Usage: !support
 */
export default {
  name: 'support',
  description: 'Get support information',
  usage: '!support',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    const supportText = `
💬 *SUPPORT & HELP*

📞 Issues or Questions?
Contact: T20_STARBOY

🔗 Quick Links:
• !menu - Show all commands
• !help - Get help
• !info - Bot information

🐛 Report a Bug:
Send details to owner with !support

💡 Suggestions:
We welcome your ideas!

⏱️ Response Time:
Usually within 24 hours

Thank you for using LUCID MD! 🙏
    `.trim();
    
    await sock.sendMessage(from, { 
      text: supportText 
    });
  }
};
