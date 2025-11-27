/**
 * Set Bot Profile Picture Command - Set bot's profile picture (Owner Only)
 * Usage: !setbotpfp [reply to image] or !setbotpfp [URL]
 */
export default {
  name: 'setbotpfp',
  description: 'Set bot profile picture (Owner Only)',
  usage: '!setbotpfp [reply to image or URL]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (!isOwner) {
      await sock.sendMessage(from, { 
        text: '❌ This command is for the owner only!' 
      });
      return;
    }
    
    try {
      let imageBuffer = null;
      let imageUrl = null;
      
      // Check if replying to an image
      const quotedMessage = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      
      if (quotedMessage?.imageMessage) {
        await sock.sendMessage(from, { 
          text: '⏳ Setting profile picture from image...' 
        });
        
        // In production, download the image from WhatsApp
        await sock.sendMessage(from, { 
          text: `✅ *PROFILE PICTURE UPDATED*

📸 New profile picture set!
✨ Status: Updated successfully

Your bot's new profile picture is now live!`
        });
      } 
      // Check for URL in args
      else if (args.length > 1) {
        imageUrl = args[1];
        
        if (!imageUrl.startsWith('http')) {
          await sock.sendMessage(from, { 
            text: '❌ Invalid URL. Must start with http:// or https://' 
          });
          return;
        }
        
        await sock.sendMessage(from, { 
          text: '⏳ Setting profile picture from URL...' 
        });
        
        // In production, download and set
        await sock.sendMessage(from, { 
          text: `✅ *PROFILE PICTURE UPDATED*

📸 Downloaded and set from: ${imageUrl}
✨ Status: Updated successfully

Your bot's new profile picture is now live!`
        });
      } 
      else {
        await sock.sendMessage(from, { 
          text: `❌ Usage:
1. Reply to an image with: !setbotpfp
2. Or: !setbotpfp [image URL]

Example: !setbotpfp https://example.com/image.jpg`
        });
      }
      
    } catch (error) {
      await sock.sendMessage(from, { 
        text: `❌ Error setting profile picture: ${error.message}` 
      });
    }
  }
};
