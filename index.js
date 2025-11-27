import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState,
} from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import pino from 'pino';
import { loadCommandsAsync } from './lib/commandHandler.js';
import { decodeSession, saveAuthInfo } from './lib/sessionHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logger = pino({ transport: { target: 'pino-pretty' } });

let OWNER_NUMBER = '';
let sock = null;
let isConnecting = false;
let commands = {};

// Load session from Base64
async function initializeSession() {
  try {
    console.log(chalk.cyan('🔍 Reading session from session_id.txt...'));
    
    if (!fs.existsSync(path.join(__dirname, 'session_id.txt'))) {
      throw new Error('session_id.txt not found! Please create it with your Base64 encoded session.');
    }

    const base64Session = fs.readFileSync(path.join(__dirname, 'session_id.txt'), 'utf-8').trim();
    
    if (!base64Session) {
      throw new Error('session_id.txt is empty! Please add your Base64 encoded session.');
    }

    console.log(chalk.cyan('📦 Decoding Base64 session...'));
    const decodedSession = decodeSession(base64Session);
    
    console.log(chalk.cyan('💾 Saving to auth_info/creds.json...'));
    saveAuthInfo(decodedSession);

    // Extract owner number from creds
    if (decodedSession.me && decodedSession.me.id) {
      OWNER_NUMBER = decodedSession.me.id.split(':')[0];
      console.log(chalk.green(`✅ Owner Number: ${OWNER_NUMBER}`));
    }

    console.log(chalk.green('✅ Session loaded successfully!'));
  } catch (error) {
    console.error(chalk.red('❌ Session Error:'), error.message);
    process.exit(1);
  }
}

// Main bot connection
async function connectBot() {
  if (isConnecting) return;
  isConnecting = true;

  try {
    const { state, saveCreds } = await useMultiFileAuthState(path.join(__dirname, 'auth_info'));

    sock = makeWASocket({
      auth: state,
      printQRInTerminal: false,
      logger: pino({ level: 'silent' }),
      browser: ['LUCID MD', 'Safari', '3.0'],
      defaultQueryTimeoutMs: undefined,
      shouldSyncHistoryMessage: false,
      transactionOpts: { maxRetries: 1, delayMs: 100 },
      retryRequestDelayMs: 100,
      fireInitQueries: false,
      markOnlineOnConnect: true,
    });

    // Connection updates
    sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect, qr } = update;

      if (qr) {
        console.log(chalk.yellow('📱 QR Code received, scan to connect'));
      }

      if (connection === 'close') {
        const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
        console.log(chalk.red('❌ Connection closed:'), lastDisconnect?.error?.message || 'Unknown error');
        
        if (shouldReconnect) {
          console.log(chalk.yellow('🔄 Attempting to reconnect...'));
          isConnecting = false;
          setTimeout(() => connectBot(), 3000);
        } else {
          console.log(chalk.red('❌ Logged out. Please re-authenticate.'));
          process.exit(1);
        }
      } else if (connection === 'open') {
        console.log(chalk.green('🎉 LUCID MD by T20_STARBOY connected successfully!'));
        isConnecting = false;
      } else if (connection === 'connecting') {
        console.log(chalk.blue('🔗 Connecting to WhatsApp...'));
      }
    });

    // Credentials update
    sock.ev.on('creds.update', saveCreds);

    // Message handler
    sock.ev.on('messages.upsert', async (m) => {
      try {
        const message = m.messages[0];
        if (!message.message || message.key.fromMe) return;

        const text = message.message.conversation || message.message.extendedTextMessage?.text || '';
        const from = message.key.remoteJid;
        const senderJid = message.key.participant || from;
        const isGroup = from.includes('@g.us');
        const isOwner = senderJid.split('@')[0] === OWNER_NUMBER;

        if (!text.startsWith('!')) return;

        const args = text.slice(1).trim().split(/\s+/);
        const command = args[0].toLowerCase();

        console.log(chalk.blue(`📨 Command: ${command} from ${senderJid}`));

        // Get command from loaded commands
        const cmd = commands[command];

        if (cmd) {
          try {
            await cmd.execute(sock, message, args, OWNER_NUMBER, isOwner, isGroup);
          } catch (cmdError) {
            console.error(chalk.red('❌ Command error:'), cmdError.message);
            await sock.sendMessage(from, { text: '❌ Error executing command' });
          }
        } else {
          await sock.sendMessage(from, { text: `❌ Command not found. Type !menu for help` });
        }
      } catch (error) {
        console.error(chalk.red('❌ Message handler error:'), error.message);
      }
    });

  } catch (error) {
    console.error(chalk.red('❌ Bot connection error:'), error.message);
    isConnecting = false;
    setTimeout(() => connectBot(), 5000);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log(chalk.yellow('\n⛔ Shutting down gracefully...'));
  if (sock) {
    await sock.end();
  }
  process.exit(0);
});

// Anti-crash system
process.on('uncaughtException', (error) => {
  console.error(chalk.red('💥 Uncaught Exception:'), error.message);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error(chalk.red('💥 Unhandled Rejection:'), reason);
});

// Start bot
async function main() {
  console.log(chalk.magenta('════════════════════════════════════'));
  console.log(chalk.magenta('   🤖 LUCID MD - WhatsApp Bot v1.0'));
  console.log(chalk.magenta('   By: T20_STARBOY'));
  console.log(chalk.magenta('════════════════════════════════════\n'));

  await initializeSession();
  
  // Load commands before connecting
  console.log(chalk.cyan('📂 Loading commands...'));
  commands = await loadCommandsAsync();
  
  await connectBot();
}

main().catch(console.error);
