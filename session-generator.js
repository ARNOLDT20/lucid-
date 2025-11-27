import { makeWASocket, useMultiFileAuthState } from '@whiskeysockets/baileys';
import pino from 'pino';
import fs from 'fs';
import path from 'path';

const logger = pino();

async function generateSession() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║         LUCID MD - SESSION GENERATOR                   ║');
  console.log('║                   by T20_STARBOY                       ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  console.log('⏳ Initializing session generator...\n');
  
  const authFolder = './auth_info_generator';
  
  // Create auth folder if it doesn't exist
  if (!fs.existsSync(authFolder)) {
    fs.mkdirSync(authFolder, { recursive: true });
    console.log(`✅ Created ${authFolder} folder\n`);
  }

  const { state, saveCreds } = await useMultiFileAuthState(authFolder);

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: true,
  });

  // Handle connection updates
  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('📱 QR Code generated! Scan it with your WhatsApp:\n');
      console.log('   1. Open WhatsApp on your phone');
      console.log('   2. Go to Settings → Linked Devices → Link a Device');
      console.log('   3. Point your camera at the QR code above\n');
    }

    if (connection === 'connecting') {
      console.log('🔄 Connecting to WhatsApp...');
    }

    if (connection === 'open') {
      console.log('\n✅ Connected successfully!\n');
      console.log('🔐 Generating session credentials...\n');
    }

    if (connection === 'close') {
      if (
        lastDisconnect.error?.output?.statusCode !==
        DisconnectReason.loggedOut
      ) {
        console.log('⚠️  Connection closed, reconnecting...');
      } else {
        console.log('❌ Device logged out');
      }
    }
  });

  // Handle credentials update
  sock.ev.on('creds.update', async () => {
    await saveCreds();
  });

  // Wait for successful connection
  await new Promise((resolve) => {
    sock.ev.once('connection.update', (update) => {
      if (update.connection === 'open') {
        setTimeout(resolve, 2000);
      }
    });
  });

  // Get the creds.json file
  const credsPath = path.join(authFolder, 'creds.json');
  
  if (fs.existsSync(credsPath)) {
    const credsData = fs.readFileSync(credsPath);
    const base64Session = Buffer.from(credsData).toString('base64');

    console.log('════════════════════════════════════════════════════════\n');
    console.log('📋 YOUR SESSION ID (Copy this):\n');
    console.log(base64Session);
    console.log('\n════════════════════════════════════════════════════════\n');

    // Also save to a file
    fs.writeFileSync('./SESSION_ID_OUTPUT.txt', base64Session);
    console.log('✅ Session saved to: SESSION_ID_OUTPUT.txt\n');

    console.log('📝 NEXT STEPS:\n');
    console.log('1. Copy the session ID above (or from SESSION_ID_OUTPUT.txt)');
    console.log('2. Open session_id.txt in your bot folder');
    console.log('3. Replace the content with your session ID');
    console.log('4. Save the file');
    console.log('5. Run: npm install');
    console.log('6. Run: npm start\n');

    console.log('🚀 Your bot will be online shortly!\n');
  }

  // Close the connection
  sock.end();
  process.exit(0);
}

generateSession().catch((err) => {
  console.error('❌ Error generating session:', err.message);
  process.exit(1);
});
