/**
 * Error Handler - Centralized error handling
 */
import chalk from 'chalk';

export class BotError extends Error {
  constructor(message, code = 'GENERAL_ERROR') {
    super(message);
    this.name = 'BotError';
    this.code = code;
  }
}

export function handleError(error, context = 'Unknown') {
  console.error(chalk.red(`\n💥 Error in ${context}:`));
  console.error(chalk.red(`   Message: ${error.message}`));
  
  if (error.code) {
    console.error(chalk.red(`   Code: ${error.code}`));
  }
  
  if (process.env.NODE_ENV === 'development') {
    console.error(chalk.gray(`   Stack: ${error.stack}`));
  }
}

export function validateCommand(command) {
  if (!command.name || typeof command.name !== 'string') {
    throw new BotError('Command must have a valid name', 'INVALID_COMMAND');
  }
  
  if (!command.execute || typeof command.execute !== 'function') {
    throw new BotError('Command must have an execute function', 'INVALID_COMMAND');
  }
  
  return true;
}

export default {
  BotError,
  handleError,
  validateCommand,
};
