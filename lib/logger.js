/**
 * Logger Utility - Enhanced logging for the bot
 */
import chalk from 'chalk';

export const logger = {
  info: (message) => console.log(chalk.blue(`ℹ️  ${message}`)),
  success: (message) => console.log(chalk.green(`✅ ${message}`)),
  warn: (message) => console.log(chalk.yellow(`⚠️  ${message}`)),
  error: (message) => console.log(chalk.red(`❌ ${message}`)),
  debug: (message) => console.log(chalk.gray(`🐛 ${message}`)),
  command: (name, user) => console.log(chalk.blue(`📨 Command '${name}' executed by ${user}`)),
  connected: (botName) => console.log(chalk.green(`🎉 ${botName} connected successfully!`)),
};

export default logger;
