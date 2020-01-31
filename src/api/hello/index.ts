import * as Hapi from "@hapi/hapi";
import { IDatabase } from "../../database";
import { IServerConfigurations } from "../../configurations";
import { IRequest } from "../../interfaces/request";

export function init(
  server: Hapi.Server,
  configs: IServerConfigurations,
  database: IDatabase
) {
  server.route({
    method: "GET",
    path: "/",
    options: {
      handler: async (req: IRequest, h: Hapi.ResponseToolkit) => {
        return "Hello Hapi TypeScript";
      }
    }
  });
}
