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

  server.route({
    method: "POST",
    path: "/auth/login",
    options: {
      handler: userController.loginUser,
      auth: false,
      tags: ["api", "auth"],
      description: "Login a user.",
      validate: {
        payload: UserValicator.loginUserModel
      },
      plugins: {
        "hapi-swagger": {
          responses: {
            "200": {
              description: "User logged in",
              schema: UserValicator.responseTokenSchema
            },
            "401": {
              description: "User login fail."
            }
          }
        }
      }
    }
  });
}
