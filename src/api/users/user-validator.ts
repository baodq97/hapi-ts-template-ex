import * as Joi from "@hapi/joi";

export const createUserModel = Joi.object()
  .keys({
    email: Joi.string()
      .email()
      .trim()
      .required()
      .description("The email format."),
    name: Joi.string().required(),
    password: Joi.string()
      .trim()
      .required()
  })
  .label("createUserModel");

export const responseTokenSchema = Joi.object()
  .keys({
    token: Joi.string().description("This is token response")
  })
  .label("TokenResponseModel");

export const loginUserModel = Joi.object()
  .keys({
    email: Joi.string()
      .email()
      .trim()
      .required()
      .description("The email format."),
    password: Joi.string()
      .trim()
      .required()
  })
  .label("LoginUserModel");
