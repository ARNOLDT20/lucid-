/**
 * Time Command - Shows current time
 * Usage: !time
 */
export default {
  name: 'time',
  description: 'Show current time and date',
  usage: '!time',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    const now = new Date();
    
    const timeText = `
🕐 *CURRENT TIME*

📅 Date: ${now.toLocaleDateString()}
🕒 Time: ${now.toLocaleTimeString()}
⏰ Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}

⌚ Full: ${now.toISOString()}
    `.trim();
    
    await sock.sendMessage(from, { 
      text: timeText 
    });
  }
};
