/**
 * Get Profile Picture Command - Get user profile picture
 * Usage: !getpfp [mention or reply]
 */
export default {
  name: 'getpfp',
  description: 'Get profile picture of user',
  usage: '!getpfp [mention user or reply to message]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    try {
      let userJid = null;
      
      // Check if it's a reply to a message
      if (message.message?.extendedTextMessage?.contextInfo?.quotedMessage) {
        userJid = message.message.extendedTextMessage.contextInfo.participant;
      } 
      // Check for mentioned user
      else if (message.message?.contextInfo?.mentionedJid && 
               message.message.contextInfo.mentionedJid.length > 0) {
        userJid = message.message.contextInfo.mentionedJid[0];
      }
      // Use sender if no mention
      else {
        userJid = message.key.participant || from;
      }
      
      // Remove group suffix if present
      userJid = userJid.replace('@g.us', '@s.whatsapp.net');
      
      await sock.sendMessage(from, { 
        text: '⏳ Fetching profile picture...' 
      });
      
      try {
        // Get profile picture
        const profilePicUrl = await sock.profilePictureUrl(userJid, 'image');
        
        const pfpText = `
📸 *PROFILE PICTURE*

✅ Profile picture found!
📷 Size: High quality
📊 Format: JPEG/PNG

Here's the profile picture you requested.
      `.trim();
        
        await sock.sendMessage(from, {
          image: { url: profilePicUrl },
          caption: pfpText
        });
        
      } catch (innerError) {
        await sock.sendMessage(from, { 
          text: `❌ User has no profile picture or privacy settings prevent access` 
        });
      }
      
    } catch (error) {
      await sock.sendMessage(from, { 
        text: `❌ Error getting profile picture: ${error.message}` 
      });
    }
  }
};
