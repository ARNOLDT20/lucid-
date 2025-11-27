/**
 * Joke Command - Tell jokes
 * Usage: !joke
 */
const jokes = [
  'Why did the bot go to school? Because it wanted to improve its code! 😄',
  'What do you call a bot that tells jokes? A laugh-o-bot! 🤖😂',
  'Why do programmers prefer dark mode? Because light attracts bugs! 🐛💡',
  'Why do Java developers wear glasses? Because they don\'t C# (C Sharp)! 👓',
  'How many programmers does it take to change a light bulb? None, that\'s a hardware problem! 💡',
  'Why did the developer go broke? Because he used up all his cache! 💸',
  'Why do programmers always mix up Halloween and Christmas? Because Oct 31 equals Dec 25! 🎃',
  'What\'s a programmer\'s favorite hangout place? Foo Bar! 🍺',
  'Why did the programmer quit his job? Because he didn\'t get arrays! 😭',
  'How do you comfort a JavaScript bug? You console it! 🖥️',
];

export default {
  name: 'joke',
  description: 'Tell a random joke',
  usage: '!joke',
  
  async execute(sock, message, args, ownerNumber, isOwner, isGroup) {
    const from = message.key.remoteJid;
    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    
    const jokeText = `
😂 *JOKE OF THE DAY*

${joke}

Made you smile? 😄
    `.trim();
    
    await sock.sendMessage(from, { 
      text: jokeText 
    });
  }
};
