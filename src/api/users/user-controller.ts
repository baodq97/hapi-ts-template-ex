import * as Hapi from "@hapi/hapi";
import * as Jwt from "jsonwebtoken";
import * as Boom from "boom";
import { IDatabase } from "../../database";
import { IServerConfigurations } from "../../configurations";
import { IUser } from "./user";
import { IRequest, ILoginRequest } from "../../interfaces/request";
import { UserMessageConstant } from "./user-message-constant";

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
      let user: IUser = null;

      let checkEmail = await this.database.userModel.validateEmail(
        request.payload["email"]
      );

      if (!checkEmail) {
        return Boom.badRequest(UserMessageConstant.EMAIL_EXIST);
      }

      user = await this.database.userModel.create(request.payload);

      return h.response({ token: this.generateToken(user) }).code(201);
    } catch (error) {
      return Boom.badRequest(error);
    }
  }

  public async loginUser(request: ILoginRequest, h: Hapi.ResponseToolkit) {
    const { email, password } = request.payload;

    let user: IUser = await this.database.userModel.findOne({ email: email });
    if (!user) {
      return Boom.unauthorized(UserMessageConstant.USER_NOT_EXIST);
    }

    if (!user.validatePassword(password)) {
      return Boom.unauthorized(UserMessageConstant.PASSWORD_IS_INVALID);
    }

    return { token: this.generateToken(user) };
  }
}
