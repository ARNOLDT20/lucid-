import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class AssetManager {
  constructor() {
    this.baseDir = path.join(__dirname, '../assets');
    this.audioDir = path.join(this.baseDir, 'audio');
    this.imageDir = path.join(this.baseDir, 'images');
    this.videoDir = path.join(this.baseDir, 'videos');
    
    // Create directories if they don't exist
    this.ensureDirectories();
  }

  ensureDirectories() {
    [this.audioDir, this.imageDir, this.videoDir].forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });
  }

  /**
   * Get audio file as buffer
   * @param {string} filename - Name of audio file
   * @returns {Buffer} File buffer
   */
  getAudio(filename) {
    const filePath = path.join(this.audioDir, filename);
    
    if (!fs.existsSync(filePath)) {
      throw new Error(`Audio file not found: ${filename}`);
    }

    return fs.readFileSync(filePath);
  }

  /**
   * Get image file as buffer
   * @param {string} filename - Name of image file
   * @returns {Buffer} File buffer
   */
  getImage(filename) {
    const filePath = path.join(this.imageDir, filename);
    
    if (!fs.existsSync(filePath)) {
      throw new Error(`Image file not found: ${filename}`);
    }

    return fs.readFileSync(filePath);
  }

  /**
   * Get video file as buffer
   * @param {string} filename - Name of video file
   * @returns {Buffer} File buffer
   */
  getVideo(filename) {
    const filePath = path.join(this.videoDir, filename);
    
    if (!fs.existsSync(filePath)) {
      throw new Error(`Video file not found: ${filename}`);
    }

    return fs.readFileSync(filePath);
  }

  /**
   * Save audio file
   * @param {string} filename - Name to save as
   * @param {Buffer} buffer - File buffer
   */
  saveAudio(filename, buffer) {
    const filePath = path.join(this.audioDir, filename);
    fs.writeFileSync(filePath, buffer);
    return filePath;
  }

  /**
   * Save image file
   * @param {string} filename - Name to save as
   * @param {Buffer} buffer - File buffer
   */
  saveImage(filename, buffer) {
    const filePath = path.join(this.imageDir, filename);
    fs.writeFileSync(filePath, buffer);
    return filePath;
  }

  /**
   * Save video file
   * @param {string} filename - Name to save as
   * @param {Buffer} buffer - File buffer
   */
  saveVideo(filename, buffer) {
    const filePath = path.join(this.videoDir, filename);
    fs.writeFileSync(filePath, buffer);
    return filePath;
  }

  /**
   * List all audio files
   * @returns {Array} Array of audio filenames
   */
  listAudio() {
    return fs.readdirSync(this.audioDir).filter(f => 
      !['.md', '.txt'].some(ext => f.endsWith(ext))
    );
  }

  /**
   * List all image files
   * @returns {Array} Array of image filenames
   */
  listImages() {
    return fs.readdirSync(this.imageDir).filter(f => 
      !['.md', '.txt'].some(ext => f.endsWith(ext))
    );
  }

  /**
   * List all video files
   * @returns {Array} Array of video filenames
   */
  listVideos() {
    return fs.readdirSync(this.videoDir).filter(f => 
      !['.md', '.txt'].some(ext => f.endsWith(ext))
    );
  }

  /**
   * Delete audio file
   * @param {string} filename - Name of file to delete
   */
  deleteAudio(filename) {
    const filePath = path.join(this.audioDir, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  }

  /**
   * Delete image file
   * @param {string} filename - Name of file to delete
   */
  deleteImage(filename) {
    const filePath = path.join(this.imageDir, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  }

  /**
   * Delete video file
   * @param {string} filename - Name of file to delete
   */
  deleteVideo(filename) {
    const filePath = path.join(this.videoDir, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  }

  /**
   * Check if file exists
   * @param {string} type - 'audio', 'image', or 'video'
   * @param {string} filename - Name of file
   * @returns {Boolean}
   */
  exists(type, filename) {
    let dir;
    switch(type.toLowerCase()) {
      case 'audio':
        dir = this.audioDir;
        break;
      case 'image':
        dir = this.imageDir;
        break;
      case 'video':
        dir = this.videoDir;
        break;
      default:
        return false;
    }
    return fs.existsSync(path.join(dir, filename));
  }

  /**
   * Get file size in bytes
   * @param {string} type - 'audio', 'image', or 'video'
   * @param {string} filename - Name of file
   * @returns {Number} File size in bytes
   */
  getFileSize(type, filename) {
    let dir;
    switch(type.toLowerCase()) {
      case 'audio':
        dir = this.audioDir;
        break;
      case 'image':
        dir = this.imageDir;
        break;
      case 'video':
        dir = this.videoDir;
        break;
      default:
        return 0;
    }
    const filePath = path.join(dir, filename);
    if (fs.existsSync(filePath)) {
      return fs.statSync(filePath).size;
    }
    return 0;
  }
}

export default new AssetManager();
