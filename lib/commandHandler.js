import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Load all commands from commands folder - Async version
 * @returns {object} Object containing all loaded commands
 */
export async function loadCommands() {
  const commands = {};
  const commandsPath = path.join(__dirname, '../commands');

  // Create commands folder if it doesn't exist
  if (!fs.existsSync(commandsPath)) {
    fs.mkdirSync(commandsPath, { recursive: true });
    console.log(chalk.yellow('⚠️  commands folder created. Add command files here.'));
    return commands;
  }

  const files = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));

  for (const file of files) {
    try {
      const commandPath = path.join(commandsPath, file);
      const importedModule = await import(`file://${commandPath}`);
      const command = importedModule.default || importedModule;

      // Validate command structure
      if (!command.name || !command.execute) {
        console.warn(chalk.yellow(`⚠️  Skipping ${file}: Missing 'name' or 'execute'`));
        continue;
      }

      commands[command.name.toLowerCase()] = command;
      console.log(chalk.green(`✅ Loaded command: ${command.name}`));
    } catch (error) {
      console.warn(chalk.yellow(`⚠️  Failed to load ${file}: ${error.message}`));
    }
  }

  return commands;
}

/**
 * Async version of loadCommands for top-level await
 */
export async function loadCommandsAsync() {
  return loadCommands();
}
