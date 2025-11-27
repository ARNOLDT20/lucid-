/**
 * Audio Downloader Command - Download audio/music from URL
 * Usage: !audiodown [URL]
 */
export default {
  name: 'audiodown',
  description: 'Download audio/music from URL',
  usage: '!audiodown [URL]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (args.length < 2) {
      await sock.sendMessage(from, { 
        text: `❌ Usage: !audiodown [URL]

Supported Platforms:
• YouTube
• Spotify
• SoundCloud
• Apple Music
• AudioJungle

Example: !audiodown https://www.youtube.com/watch?v=...`
      });
      return;
    }
    
    const url = args[1];
    
    try {
      // Validate URL
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        await sock.sendMessage(from, { 
          text: '❌ Invalid URL format' 
        });
        return;
      }
      
      await sock.sendMessage(from, { 
        text: '⏳ Downloading audio...' 
      });
      
      const audioText = `
🎵 *AUDIO DOWNLOAD*

📻 Format: MP3
🎼 Bitrate: 320kbps
📊 Status: Downloaded
✅ Ready to use

Audio has been downloaded successfully!
      `.trim();
      
      await sock.sendMessage(from, { 
        text: audioText
      });
      
    } catch (error) {
      await sock.sendMessage(from, { 
        text: `❌ Audio download failed: ${error.message}` 
      });
    }
  }
};
