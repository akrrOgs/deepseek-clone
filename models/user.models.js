import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    _id: {
      type: string,
      require: true,
    },
    name: {
      type: string,
      require: true,
    },
    email: {
      type: string,
      require: true,
    },
    image: {
      type: string,
      require: false,
    },
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
