import * as Hapi from "@hapi/hapi";
import { IDatabase } from "../../database";
import { IServerConfigurations } from "../../configurations";
import UserController from "./user-controller";
import * as UserValicator from "./user-validator";

export default function(
  server: Hapi.Server,
  serverConfig: IServerConfigurations,
  database: IDatabase
) {
  const userController = new UserController(serverConfig, database);
  server.bind(userController);
  server.route({
    method: "POST",
    path: "/users",
    options: {
      handler: userController.createUser,
      auth: false,
      tags: ["api", "users"],
      description: "Create a user",
      validate: {
        payload: UserValicator.createUserModel
      },
      plugins: {
        "hapi-swagger": {
          responses: {
            "201": {
              description: "User created",
              schema: UserValicator.responseTokenSchema
            },
            "400": {
              description: "Request Error with BadRequest"
            }
          }
        }
      }
    }
  });
}
