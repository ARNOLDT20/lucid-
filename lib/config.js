/**
 * Config Helper - Bot configuration and constants
 */

export const BOT_INFO = {
  NAME: 'LUCID MD',
  OWNER: 'T20_STARBOY',
  VERSION: '1.0.0',
  PREFIX: '!',
};

export const PLATFORM_INFO = {
  SUPPORTED_PLATFORMS: [
    'Replit',
    'Heroku',
    'Railway',
    'Render',
    'VPS',
  ],
};

export const FEATURES = {
  AUTO_RECONNECT: true,
  ANTI_CRASH: true,
  COMMAND_HANDLER: true,
  MULTI_DEVICE: true,
  SESSION_MANAGEMENT: true,
};

export default {
  BOT_INFO,
  PLATFORM_INFO,
  FEATURES,
};
