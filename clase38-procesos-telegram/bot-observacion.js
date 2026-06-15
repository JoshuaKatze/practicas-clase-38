require("dotenv").config();

const { Telegraf } = require("telegraf");

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error("Falta TELEGRAM_BOT_TOKEN en el archivo .env");
  process.exit(1);
}

const bot = new Telegraf(token);

// El equivalente a bot.on("message") en Telegraf es usar el middleware bot.on("text")
bot.on("text", (ctx) => {
  console.log("Mensaje recibido:", ctx.message.text);
});

// Iniciamos el bot en modo polling (observación)
bot.launch()
  .then(() => console.log("Bot en modo observación. El proceso está corriendo..."))
  .catch((error) => console.error("Error al iniciar el bot:", error.message));

// Manejo de cierre limpio del proceso (para que no se quede colgado al presionar Ctrl+C)
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));

// cambie Telegraf pues anteriormente me estaba dando problemas, no ejecutaba nada