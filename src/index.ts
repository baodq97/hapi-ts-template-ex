import * as Server from "./server";
import * as Configs from "./configurations";
import * as Database from "./database";

console.log(`Running environment ${process.env.NODE_ENV || "dev"}`);

// Catch unhandling unexpected exceptions
process.on("uncaughtException", (error: Error) => {
  console.error(`uncaughtException ${error.message}`);
});

// Catch unhandling rejected promises
process.on("unhandledRejection", (reason: any) => {
  console.error(`unhandledRejection ${reason}`);
});

const start = async ({ config, db }) => {
  try {
    const server = await Server.init(config, db);
    await server.start();
    console.log(`Server running at: ${server.info.uri}`);
  } catch (error) {
    console.error(`Error starting server: ${error.message}`);
    throw error;
  }
};

// Init Database
const dbConfigs = Configs.getDatabaseConfig();
const database = Database.init(dbConfigs);

//Server config
const serverConfigs = Configs.getServerConfigs();

//Start the server

start({ config: serverConfigs, db: database });
