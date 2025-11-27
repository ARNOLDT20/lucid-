/**
 * Random Command - Generate random numbers/choices
 * Usage: !random [1-100] or !random choice1 choice2 choice3
 */
export default {
  name: 'random',
  description: 'Generate random number or pick random choice',
  usage: '!random [max] or !random [choice1] [choice2] ...',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (args.length < 2) {
      await sock.sendMessage(from, { 
        text: '❌ Usage:\n!random [max] - Random number 1-max\n!random choice1 choice2 choice3 - Pick one' 
      });
      return;
    }
    
    const input = args.slice(1);
    
    // Check if it's a number (random 1 to N)
    if (input.length === 1 && !isNaN(input[0])) {
      const max = parseInt(input[0]);
      
      if (max < 1) {
        await sock.sendMessage(from, { 
          text: '❌ Number must be at least 1' 
        });
        return;
      }
      
      const random = Math.floor(Math.random() * max) + 1;
      
      const text = `
🎲 *RANDOM NUMBER*

Range: 1 - ${max}
✅ Result: ${random}
      `.trim();
      
      await sock.sendMessage(from, { text });
    } else {
      // Pick random choice
      const choice = input[Math.floor(Math.random() * input.length)];
      
      const text = `
🎲 *RANDOM CHOICE*

Options: ${input.length}
✅ Picked: ${choice}
      `.trim();
      
      await sock.sendMessage(from, { text });
    }
  }
};
