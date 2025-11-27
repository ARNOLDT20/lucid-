/**
 * Echo Command - Repeats user message
 * Usage: !echo [text]
 */
export default {
  name: 'echo',
  description: 'Echo user message',
  usage: '!echo [text]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (args.length < 2) {
      await sock.sendMessage(from, { 
        text: '❌ Usage: !echo [text]' 
      });
      return;
    }
    
    const text = args.slice(1).join(' ');
    const echoText = `📢 *Echo:*\n\n${text}`;
    
    await sock.sendMessage(from, { 
      text: echoText 
    });
  }
};
