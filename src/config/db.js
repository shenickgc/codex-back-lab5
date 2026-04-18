const mongoose = require("mongoose");

const connectDB = async () => {
  const { MONGODB_URI, MONGODB_DB_NAME } = process.env;

  if (!MONGODB_URI || !MONGODB_DB_NAME) {
    throw new Error("Faltan las variables MONGODB_URI o MONGODB_DB_NAME.");
  }

  await mongoose.connect(MONGODB_URI, {
    dbName: MONGODB_DB_NAME,
  });

  console.log(`MongoDB conectado a la base de datos "${MONGODB_DB_NAME}".`);
};

module.exports = connectDB;
