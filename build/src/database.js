"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Mongoose = require("mongoose");
const logging_1 = require("./plugins/logging/logging");
const user_1 = require("./api/users/user");
function init(config) {
    Mongoose.Promise = Promise;
    Mongoose.connect(process.env.MONGO_URL || config.connectionString);
    let mongoDb = Mongoose.connection;
    mongoDb.on("error", () => {
        console.log(`Unable to connect to database: ${config.connectionString}`);
    });
    mongoDb.once("open", () => {
        console.log(`Connected to database: ${config.connectionString}`);
    });
    return {
        loggingModel: logging_1.LoggingModel,
        userModel: user_1.UserModel
    };
}
exports.init = init;
//# sourceMappingURL=database.js.map