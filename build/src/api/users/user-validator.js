"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Joi = require("@hapi/joi");
exports.createUserModel = Joi.object()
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
exports.responseTokenSchema = Joi.object()
    .keys({
    token: Joi.string().description("This is token response")
})
    .label("TokenResponseModel");
//# sourceMappingURL=user-validator.js.map