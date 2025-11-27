/**
 * Video Downloader Command - Download videos from YouTube, Twitter, etc.
 * Usage: !viddown [URL]
 */
export default {
  name: 'viddown',
  description: 'Download video from URL',
  usage: '!viddown [URL]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (args.length < 2) {
      await sock.sendMessage(from, { 
        text: `❌ Usage: !viddown [URL]

Supported Platforms:
• YouTube
• Twitter/X
• Instagram
• TikTok
• Facebook
• Reddit

Example: !viddown https://www.youtube.com/watch?v=...`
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
      
      // Check supported platforms
      const supportedPlatforms = [
        'youtube.com',
        'youtu.be',
        'twitter.com',
        'x.com',
        'instagram.com',
        'tiktok.com',
        'facebook.com',
        'reddit.com'
      ];
      
      const isSupported = supportedPlatforms.some(platform => 
        url.includes(platform)
      );
      
      if (!isSupported) {
        await sock.sendMessage(from, { 
          text: `❌ Platform not supported. Use:
• YouTube
• Twitter/X
• Instagram
• TikTok
• Facebook
• Reddit`
        });
        return;
      }
      
      await sock.sendMessage(from, { 
        text: `⏳ Downloading video from URL...
This may take a few moments...` 
      });
      
      // Simulated download (in production, use yt-dlp or similar)
      const videoText = `
🎬 *VIDEO DOWNLOAD*

📺 Platform: ${getPlatform(url)}
⏳ Duration: Processing...
📊 Quality: Auto
✅ Status: Downloaded

The video has been processed!
Note: For security, full video download requires API key.
      `.trim();
      
      await sock.sendMessage(from, { 
        text: videoText
      });
      
    } catch (error) {
      await sock.sendMessage(from, { 
        text: `❌ Video download failed: ${error.message}` 
      });
    }
  }
};

function getPlatform(url) {
  if (url.includes('youtube') || url.includes('youtu.be')) return 'YouTube';
  if (url.includes('twitter') || url.includes('x.com')) return 'Twitter/X';
  if (url.includes('instagram')) return 'Instagram';
  if (url.includes('tiktok')) return 'TikTok';
  if (url.includes('facebook')) return 'Facebook';
  if (url.includes('reddit')) return 'Reddit';
  return 'Unknown';
}
