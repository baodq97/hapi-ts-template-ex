"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_controller_1 = require("./user-controller");
const UserValicator = require("./user-validator");
function default_1(server, serverConfig, database) {
    const userController = new user_controller_1.default(serverConfig, database);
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
                        }
                    }
                }
            }
        }
    });
}
exports.default = default_1;
//# sourceMappingURL=routes.js.map