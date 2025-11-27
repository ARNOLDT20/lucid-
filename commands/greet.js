/**
 * Greet Command - Personalized greeting
 * Usage: !greet [name]
 */
export default {
  name: 'greet',
  description: 'Get a personalized greeting',
  usage: '!greet [name]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    const name = args.slice(1).join(' ') || 'Friend';
    const hour = new Date().getHours();
    
    let greeting = '👋 Good morning';
    if (hour >= 12 && hour < 18) greeting = '🌤️ Good afternoon';
    else if (hour >= 18) greeting = '🌙 Good evening';
    
    const greetText = `
${greeting}, ${name}! 

Welcome to LUCID MD 🤖
Hope you have a great day ahead! 🌟

© T20_STARBOY
    `.trim();
    
    await sock.sendMessage(from, { 
      text: greetText 
    });
  }
};
