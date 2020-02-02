import * as Mongoose from "mongoose";
import * as Bcrypt from "bcryptjs";

export interface IUserModel extends Mongoose.Model<IUser> {
  validateEmail(email: string): Promise<boolean>;
}

export interface IUser extends Mongoose.Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updateAt: Date;
  validatePassword(requestPassword: string): boolean;
}

export const UserSchema = new Mongoose.Schema(
  {
    email: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    password: { type: String, required: true }
  },
  {
    timestamps: true
  }
);

function hashPassword(password: string): string {
  if (!password) {
    return null;
  }
  return Bcrypt.hashSync(password, Bcrypt.genSaltSync(10));
}

UserSchema.methods.validatePassword = function(requestPassword: string) {
  return Bcrypt.compareSync(requestPassword, this.password);
};

UserSchema.static("validateEmail", async function(
  email: string
): Promise<boolean> {
  return (await this.where({ email: email }).count()) > 0 ? false : true;
});

UserSchema.pre("save", function(next) {
  const user = this;
  if (!user.isModified("password")) {
    return next();
  }
  user["password"] = hashPassword(user["password"]);
  return next();
});

UserSchema.pre("findOneAndUpdate", function() {
  const password = hashPassword(this.getUpdate().$set.password);

  if (!password) {
    return;
  }

  this.findOneAndUpdate({}, { password: password });
});

export const UserModel: IUserModel = Mongoose.model<IUser, IUserModel>(
  "User",
  UserSchema
);
