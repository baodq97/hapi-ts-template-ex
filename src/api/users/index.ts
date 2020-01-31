import * as Hapi from "@hapi/hapi";
import { IDatabase } from "../../database";
import { IServerConfigurations } from "../../configurations";
import Routes from "./routes";
import { IRequest } from "../../interfaces/request";

export function init(
  server: Hapi.Server,
  configs: IServerConfigurations,
  database: IDatabase
) {
  Routes(server, configs, database);
}
