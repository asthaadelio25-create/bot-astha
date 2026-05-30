const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'Asthaza.aternos.me', // Ganti dengan IP Server
  port: 48259,            // Ganti jika port server berbeda
  username: 'BotTermux',  // Nama bot kamu
  // version: '1.26.20.4'    // Buka tanda komend di awal jika ingin mengunci versi Minecraft tertentu
});

bot.on('spawn', () => {
  console.log('Bot berhasil masuk ke dalam server!');
});

bot.on('chat', (username, message) => {
  if (username === bot.username) return;
  if (message === 'halo') {
    bot.chat(`Halo @${username}!`);
  }
});

// Mengatasi error agar bot tidak crash/berhenti tiba-tiba
bot.on('kicked', console.log);
bot.on('error', console.log);

