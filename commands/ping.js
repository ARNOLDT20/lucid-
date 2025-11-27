/**
 * Ping Command - Bot responds with status message
 * Usage: !ping
 */
import assetManager from '../lib/assetManager.js';

export default {
  name: 'ping',
  description: 'Check if bot is online',
  usage: '!ping',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    const responseText = `🏓 *Pong!*\n\n✅ LUCID MD is online and running!\n\nBot by: *T20_STARBOY*`;
    
    try {
      // Check if audio file exists in assets/audio
      const audioFiles = assetManager.listAudio();
      
      if (audioFiles && audioFiles.length > 0) {
        // Use first audio file as ping sound
        const audioFile = audioFiles[0];
        const audioBuffer = assetManager.getAudio(audioFile);
        
        // Send audio first, then text
        await sock.sendMessage(from, {
          audio: audioBuffer,
          mimetype: 'audio/mpeg',
          ppt: false
        });
      }
    } catch (error) {
      console.log('No audio file found for ping');
    }
    
    await sock.sendMessage(from, { 
      text: responseText 
    });
  }
};
