import * as Hapi from "@hapi/hapi";
import * as Jwt from "jsonwebtoken";
import * as Boom from "boom";
import { IDatabase } from "../../database";
import { IServerConfigurations } from "../../configurations";
import { IUser } from "./user";
import { IRequest } from "../../interfaces/request";

export default class UserController {
  private database: IDatabase;
  private configs: IServerConfigurations;
  constructor(configs: IServerConfigurations, database: IDatabase) {
    this.configs = configs;
    this.database = database;
  }
  private generateToken(user: IUser): string {
    const jwtSecret = this.configs.jwtSecret;
    const jwtExpiration = this.configs.jwtExpiration;
    const payload = { id: user._id };

    return Jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiration });
  }

  public async createUser(request: IRequest, h: Hapi.ResponseToolkit) {
    try {
      let user = await this.database.userModel.create(request.payload);
      return h.response({ token: this.generateToken(user) }).code(201);
    } catch (error) {
      return Boom.badImplementation(error);
    }
  }
}
