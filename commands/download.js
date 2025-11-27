/**
 * Download Command - Download media from URL
 * Usage: !download [URL]
 */
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  name: 'download',
  description: 'Download file from URL',
  usage: '!download [URL]',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    
    if (args.length < 2) {
      await sock.sendMessage(from, { 
        text: '❌ Usage: !download [URL]\nExample: !download https://example.com/file.pdf' 
      });
      return;
    }
    
    const url = args[1];
    
    try {
      // Validate URL
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        await sock.sendMessage(from, { 
          text: '❌ Invalid URL. Must start with http:// or https://' 
        });
        return;
      }
      
      await sock.sendMessage(from, { 
        text: '⏳ Downloading file...' 
      });
      
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 30000,
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      });
      
      // Get filename from URL or use default
      const urlParts = url.split('/');
      let filename = urlParts[urlParts.length - 1];
      
      if (!filename || filename.includes('?')) {
        filename = `download_${Date.now()}`;
      }
      
      // Limit filename length
      if (filename.length > 100) {
        filename = filename.substring(0, 100);
      }
      
      const fileSize = response.data.length;
      const fileSizeMB = (fileSize / (1024 * 1024)).toFixed(2);
      
      // Check file size (limit to 100MB)
      if (fileSize > 100 * 1024 * 1024) {
        await sock.sendMessage(from, { 
          text: `❌ File too large (${fileSizeMB}MB). Max: 100MB` 
        });
        return;
      }
      
      const downloadText = `
📥 *DOWNLOAD COMPLETE*

📄 Filename: ${filename}
📊 Size: ${fileSizeMB}MB
✅ Status: Downloaded

The file has been downloaded successfully!
      `.trim();
      
      await sock.sendMessage(from, { 
        text: downloadText,
        mimetype: 'text/plain'
      });
      
    } catch (error) {
      let errorMsg = '❌ Download failed';
      
      if (error.code === 'ENOTFOUND') {
        errorMsg = '❌ URL not found or invalid domain';
      } else if (error.response?.status === 404) {
        errorMsg = '❌ File not found (404)';
      } else if (error.message.includes('timeout')) {
        errorMsg = '❌ Download timeout. File too large or connection too slow';
      }
      
      await sock.sendMessage(from, { 
        text: errorMsg 
      });
    }
  }
};
