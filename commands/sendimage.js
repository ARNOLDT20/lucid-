import assetManager from '../lib/assetManager.js';

export default {
  name: 'sendimage',
  description: 'Send image from bot assets',
  usage: '!sendimage <filename> [caption] or !sendimage list',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const remoteJid = message.key.remoteJid;

    try {
      if (!args || args.length === 0) {
        return await sock.sendMessage(remoteJid, {
          text: '🖼️ *Image Sender*\n\n' +
                'Usage: !sendimage <filename> [caption]\n' +
                'Example: !sendimage bot-logo.png Hello!\n\n' +
                'Type: !sendimage list (to see available files)'
        });
      }

      if (args[0].toLowerCase() === 'list') {
        const imageFiles = assetManager.listImages();
        
        if (imageFiles.length === 0) {
          return await sock.sendMessage(remoteJid, {
            text: '🖼️ No image files available yet.\n\nAdd images to: assets/images/'
          });
        }

        let list = '🖼️ *Available Image Files*\n\n';
        imageFiles.forEach((file, index) => {
          const size = assetManager.getFileSize('image', file);
          const sizeMB = (size / 1024 / 1024).toFixed(2);
          list += `${index + 1}. ${file} (${sizeMB}MB)\n`;
        });

        return await sock.sendMessage(remoteJid, { text: list });
      }

      const filename = args[0];
      const caption = args.slice(1).join(' ') || '';

      if (!assetManager.exists('image', filename)) {
        return await sock.sendMessage(remoteJid, {
          text: `❌ Image file not found: ${filename}\n\nType !sendimage list to see available files`
        });
      }

      const imageBuffer = assetManager.getImage(filename);

      await sock.sendMessage(remoteJid, {
        image: imageBuffer,
        caption: caption || 'Image from LUCID MD'
      });

      console.log(`✅ Sent image: ${filename}`);

    } catch (error) {
      await sock.sendMessage(remoteJid, {
        text: `❌ Error: ${error.message}`
      });
      console.error('SendImage Error:', error);
    }
  }
};
