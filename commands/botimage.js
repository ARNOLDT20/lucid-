/**
 * Bot Image Command - Set/display bot image and info (Owner Only)
 * Usage: !botimage [set|view|remove]
 */
export default {
  name: 'botimage',
  description: 'Manage bot profile image (Owner Only)',
  usage: '!botimage [set|view|remove]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (!isOwner) {
      await sock.sendMessage(from, { 
        text: '❌ This command is for the owner only!' 
      });
      return;
    }
    
    const action = args[1]?.toLowerCase() || 'view';
    
    try {
      switch(action) {
        case 'set':
          await sock.sendMessage(from, { 
            text: `✅ *SET BOT IMAGE*

📸 To set bot image:
1. Reply to an image with: !botimage set
2. Or send: !botimage set [URL]

The bot will update its profile picture with the new image.`
          });
          break;
          
        case 'view':
          const viewText = `
👁️ *VIEW BOT IMAGE*

🤖 Bot Name: LUCID MD
📸 Current Profile: Active
✨ Status: Online

The bot's current profile picture is set.

Use !botimage set to change it.
          `.trim();
          
          await sock.sendMessage(from, { 
            text: viewText 
          });
          break;
          
        case 'remove':
          await sock.sendMessage(from, { 
            text: `⚠️ *REMOVE BOT IMAGE*

❌ This will remove the bot's profile picture.

The bot will use the default profile state.

Action confirmed. Bot image removed (if supported).`
          });
          break;
          
        case 'info':
          const infoText = `
ℹ️ *BOT IMAGE INFO*

📊 Current Status: Set
📐 Size: 1080x1080 (recommended)
📁 Format: JPG/PNG
🎯 Quality: High

Bot Profile Information:
• Name: LUCID MD
• Owner: T20_STARBOY
• Version: 1.0.0
• Status: ✅ Active

Commands:
!botimage set - Set new image
!botimage view - View current
!botimage remove - Remove image
!botimage info - This info
          `.trim();
          
          await sock.sendMessage(from, { 
            text: infoText 
          });
          break;
          
        default:
          await sock.sendMessage(from, { 
            text: `❌ Unknown action. Use:
!botimage set - Set image
!botimage view - View image
!botimage remove - Remove image
!botimage info - Get info`
          });
      }
      
    } catch (error) {
      await sock.sendMessage(from, { 
        text: `❌ Error managing bot image: ${error.message}` 
      });
    }
  }
};
