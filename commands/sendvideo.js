import assetManager from '../lib/assetManager.js';

export default {
  name: 'sendvideo',
  description: 'Send video from bot assets',
  usage: '!sendvideo <filename> [caption] or !sendvideo list',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const remoteJid = message.key.remoteJid;

    try {
      if (!args || args.length === 0) {
        return await sock.sendMessage(remoteJid, {
          text: '🎬 *Video Sender*\n\n' +
                'Usage: !sendvideo <filename> [caption]\n' +
                'Example: !sendvideo demo.mp4 Check this out!\n\n' +
                'Type: !sendvideo list (to see available files)'
        });
      }

      if (args[0].toLowerCase() === 'list') {
        const videoFiles = assetManager.listVideos();
        
        if (videoFiles.length === 0) {
          return await sock.sendMessage(remoteJid, {
            text: '🎬 No video files available yet.\n\nAdd videos to: assets/videos/'
          });
        }

        let list = '🎬 *Available Video Files*\n\n';
        videoFiles.forEach((file, index) => {
          const size = assetManager.getFileSize('video', file);
          const sizeMB = (size / 1024 / 1024).toFixed(2);
          list += `${index + 1}. ${file} (${sizeMB}MB)\n`;
        });

        return await sock.sendMessage(remoteJid, { text: list });
      }

      const filename = args[0];
      const caption = args.slice(1).join(' ') || '';

      if (!assetManager.exists('video', filename)) {
        return await sock.sendMessage(remoteJid, {
          text: `❌ Video file not found: ${filename}\n\nType !sendvideo list to see available files`
        });
      }

      const videoBuffer = assetManager.getVideo(filename);

      await sock.sendMessage(remoteJid, {
        video: videoBuffer,
        caption: caption || 'Video from LUCID MD',
        mimetype: 'video/mp4'
      });

      console.log(`✅ Sent video: ${filename}`);

    } catch (error) {
      await sock.sendMessage(remoteJid, {
        text: `❌ Error: ${error.message}`
      });
      console.error('SendVideo Error:', error);
    }
  }
};
