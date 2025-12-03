import chalk from "chalk";
import os from "os";
import app from "./app";
import env from "./config/env";
import { logger } from "./utils/logger";

const port = env.PORT || 5000;

const getLocalIp = (): string => {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    const iface = interfaces[name];
    if (!iface) continue;
    for (const alias of iface) {
      if (alias.family === "IPv4" && !alias.internal) {
        return alias.address;
      }
    }
  }
  return "127.0.0.1";
};

export const startUpLogger = () => {
  const localIp = getLocalIp();
  logger.info(`\n🚀 Starting Project...\n`);
  logger.info(`📝 Project Name   : ${env.PROJECT_NAME || "N/A"}`);
  logger.info(`💻 Local URL      : http://${localIp}:${port}`);
  logger.info(`🌍 Server URL     : http://${localIp}:${port}`);
  logger.info(`📚 OpenApi Dock   : http://${localIp}:${port}/openapi`);
  logger.success(`✅ Server Status  : ONLINE`);
  logger.info(`🛠️  Environment    : ${env.NODE_ENV.toUpperCase()}\n`);
  logger.success(`🎉 Project Started Successfully!\n`);
};

async function main() {
  const server = app.listen(port, () => {
    startUpLogger();
  });

  const exitHandler = () => {
    // if (server) {
    //   server.(() => {
    //     logger.error("Server closed!");
    //   });
    // }
    process.exit(1);
  };

  process.on("uncaughtException", (error) => {
    logger.error("❌ Uncaught Exception ❌");
    logger.error(chalk.red(error));
    exitHandler();
  });

  process.on("unhandledRejection", (error) => {
    logger.error("❌ Unhandled Rejection ❌");
    console.error(chalk.red(error));
    exitHandler();
  });
}

main();
