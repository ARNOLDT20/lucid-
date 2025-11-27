/**
 * Calculate Command - Simple calculator
 * Usage: !calc [expression]
 * Example: !calc 5+3*2
 */
export default {
  name: 'calc',
  description: 'Simple calculator',
  usage: '!calc [expression]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (args.length < 2) {
      await sock.sendMessage(from, { 
        text: '❌ Usage: !calc [expression]\nExample: !calc 5+3*2' 
      });
      return;
    }
    
    const expression = args.slice(1).join(' ');
    
    // Safe calculation using Function constructor
    try {
      // Only allow numbers and operators
      if (!/^[\d+\-*/.().\s]*$/.test(expression)) {
        await sock.sendMessage(from, { 
          text: '❌ Invalid characters in expression' 
        });
        return;
      }
      
      // eslint-disable-next-line no-new-func
      const result = Function('"use strict"; return (' + expression + ')')();
      
      if (typeof result === 'number') {
        const calcText = `
🧮 *CALCULATOR*

📐 Expression: ${expression}
✅ Result: ${result}
        `.trim();
        
        await sock.sendMessage(from, { 
          text: calcText 
        });
      } else {
        await sock.sendMessage(from, { 
          text: '❌ Invalid calculation result' 
        });
      }
    } catch (error) {
      await sock.sendMessage(from, { 
        text: `❌ Calculation error: ${error.message}` 
      });
    }
  }
};
