import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  _id?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  mobile?: string;
  role: "user" | "deliveryBoy" | "admin";
  image?:string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // 👍 Always good for emails
      trim: true,      // Removes spaces
    },

    password: {
      type: String,
      required: false,
      minlength: 6, // extra validation
    },

    mobile: {
      type: String,
      trim: true,
    },

    role: {
      type: String,
      enum: ["user", "deliveryBoy", "admin"],
      default: "user",
    },
    image: {
      type: String,
    },
  },
  { timestamps: true }
);

// Prevent model overwrite in Next.js hot reload
const User =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
