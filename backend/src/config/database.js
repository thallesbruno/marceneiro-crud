const mongoose = require('mongoose');

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('Defina MONGODB_URI ou MONGO_URI no arquivo .env.');
  }

  await mongoose.connect(mongoUri);
  console.log('MongoDB conectado com sucesso.');
}

module.exports = connectDatabase;
