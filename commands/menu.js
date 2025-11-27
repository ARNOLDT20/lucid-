/**
 * Menu Command - Shows all available commands
 * Usage: !menu or !help
 */
import assetManager from '../lib/assetManager.js';

export default {
  name: 'menu',
  description: 'Display all available commands',
  usage: '!menu',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    const menu = `
╔═══════════════════════════════════════╗
║  🤖 *LUCID MD - COMMAND MENU*  🤖    ║
║  WhatsApp Bot by T20_STARBOY         ║
╚═══════════════════════════════════════╝

📝 *MAIN COMMANDS:*

🏓 *!ping*
   └─ Check if bot is online
   
📋 *!menu* or *!help*
   └─ Show this menu
   
📌 *!info*
   └─ Get bot information

👤 *!owner* (Owner Only)
   └─ Get owner information

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎮 *FUN COMMANDS:*

📢 *!echo* [text]
   └─ Repeat your message

🕐 *!time*
   └─ Show current time & date

🤖 *!status*
   └─ Show bot status & uptime

🧮 *!calc* [expression]
   └─ Simple calculator (e.g. !calc 5+3*2)

🎲 *!random* [max|choice1 choice2...]
   └─ Random number or pick choice

👋 *!greet* [name]
   └─ Get a personalized greeting

😂 *!joke*
   └─ Hear a funny joke

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📥 *DOWNLOADER COMMANDS:*

📁 *!download* [URL]
   └─ Download file from URL

🎬 *!viddown* [URL]
   └─ Download video (YouTube, Twitter, etc)

🎵 *!audiodown* [URL]
   └─ Download audio/music

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📸 *PROFILE COMMANDS:*

👁️ *!getpfp* [mention/reply]
   └─ Get user's profile picture

📷 *!setbotpfp* [reply/URL]
   └─ Set bot profile picture (Owner Only)

🖼️ *!botimage* [set|view|remove|info]
   └─ Manage bot image (Owner Only)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔒 *ADMIN COMMANDS:*

👑 *!admin* [info|stats]
   └─ Admin panel (Owner Only)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💬 *SUPPORT:*

💬 *!support*
   └─ Get support information

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚙️ *PREFIX:* !
📍 *STATUS:* ✅ Online
🎯 *VERSION:* 1.0.0
📊 *COMMANDS:* 20+ available

Type any command with ! prefix to execute.
For example: !ping or !time

Made with ❤️ by T20_STARBOY
    `;
    
    try {
      // Check if audio file exists in assets/audio
      const audioFiles = assetManager.listAudio();
      
      if (audioFiles && audioFiles.length > 0) {
        // Use first audio file as menu sound
        const audioFile = audioFiles[0];
        const audioBuffer = assetManager.getAudio(audioFile);
        
        // Send menu with audio
        await sock.sendMessage(from, {
          audio: audioBuffer,
          mimetype: 'audio/mpeg',
          ppt: false
        });
      }
    } catch (error) {
      console.log('No audio file found for menu');
    }
    
    await sock.sendMessage(from, { 
      text: menu 
    });
  }
};
