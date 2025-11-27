import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Decode Base64 session string
 * @param {string} base64String - Base64 encoded session
 * @returns {object} Decoded session object
 */
export function decodeSession(base64String) {
  try {
    const decoded = Buffer.from(base64String, 'base64').toString('utf-8');
    return JSON.parse(decoded);
  } catch (error) {
    throw new Error(`Failed to decode session: ${error.message}`);
  }
}

/**
 * Save decoded session to auth_info/creds.json
 * @param {object} decodedSession - Decoded session object
 */
export function saveAuthInfo(decodedSession) {
  const authPath = path.join(__dirname, '../auth_info');
  
  // Create auth_info folder if it doesn't exist
  if (!fs.existsSync(authPath)) {
    fs.mkdirSync(authPath, { recursive: true });
  }

  // Save creds.json
  const credsPath = path.join(authPath, 'creds.json');
  fs.writeFileSync(credsPath, JSON.stringify(decodedSession, null, 2));
}

/**
 * Get owner number from creds.json
 * @returns {string} Owner JID
 */
export function getOwnerNumber() {
  const authPath = path.join(__dirname, '../auth_info');
  const credsPath = path.join(authPath, 'creds.json');

  if (!fs.existsSync(credsPath)) {
    throw new Error('creds.json not found');
  }

  const creds = JSON.parse(fs.readFileSync(credsPath, 'utf-8'));
  
  if (creds.me && creds.me.id) {
    return creds.me.id.split(':')[0];
  }

  throw new Error('Could not extract owner number from creds.json');
}
