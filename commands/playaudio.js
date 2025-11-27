import assetManager from '../lib/assetManager.js';

export default {
  name: 'playaudio',
  description: 'Play audio from bot assets',
  usage: '!playaudio <filename> or !playaudio list',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const remoteJid = message.key.remoteJid;

    try {
      if (!args || args.length === 0) {
        return await sock.sendMessage(remoteJid, {
          text: '🎵 *Audio Player*\n\n' +
                'Usage: !playaudio <filename>\n' +
                'Example: !playaudio notification.mp3\n\n' +
                'Type: !playaudio list (to see available files)'
        });
      }

      if (args[0].toLowerCase() === 'list') {
        const audioFiles = assetManager.listAudio();
        
        if (audioFiles.length === 0) {
          return await sock.sendMessage(remoteJid, {
            text: '🎵 No audio files available yet.\n\nAdd audio files to: assets/audio/'
          });
        }

        let list = '🎵 *Available Audio Files*\n\n';
        audioFiles.forEach((file, index) => {
          const size = assetManager.getFileSize('audio', file);
          const sizeMB = (size / 1024 / 1024).toFixed(2);
          list += `${index + 1}. ${file} (${sizeMB}MB)\n`;
        });

        return await sock.sendMessage(remoteJid, { text: list });
      }

      const filename = args.join(' ');

      if (!assetManager.exists('audio', filename)) {
        return await sock.sendMessage(remoteJid, {
          text: `❌ Audio file not found: ${filename}\n\nType !playaudio list to see available files`
        });
      }

      const audioBuffer = assetManager.getAudio(filename);

      await sock.sendMessage(remoteJid, {
        audio: audioBuffer,
        mimetype: 'audio/mpeg',
        ptt: false
      });

      console.log(`✅ Sent audio: ${filename}`);

    } catch (error) {
      await sock.sendMessage(remoteJid, {
        text: `❌ Error: ${error.message}`
      });
      console.error('PlayAudio Error:', error);
    }
  }
};
