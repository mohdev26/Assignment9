import User from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { encrypt } from "../../utils/encryption.js";

export const signup = async (req, res) => {
  const { name, email, password, phone, age } = req.body;

  const userExist = await User.findOne({ email });

  if (userExist) {
    return res.json({ message: "Email already exists" });
  }

  const hashedPassword = bcrypt.hashSync(password, 8);

  const encryptedPhone = encrypt(phone);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone: encryptedPhone,
    age,
  });

  res.json({
    message: "User added successfully",
    user,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ message: "Invalid email or password" });
  }

  const match = bcrypt.compareSync(password, user.password);

  if (!match) {
    return res.json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { userId: user._id },
    process.env.SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token,
  });
};

export const updateUser = async (req, res) => {
  const { email } = req.body;

  if (email) {
    const emailExist = await User.findOne({ email });

    if (emailExist) {
      return res.json({ message: "Email already exists" });
    }
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.userId,
    req.body,
    { new: true }
  );

  if (!updatedUser) {
    return res.json({ message: "User not found" });
  }

  res.json({
    message: "User updated",
    updatedUser,
  });
};

export const deleteUser = async (req, res) => {
  const deletedUser = await User.findByIdAndDelete(req.userId);

  if (!deletedUser) {
    return res.json({ message: "User not found" });
  }

  res.json({ message: "User deleted" });
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.userId);

  if (!user) {
    return res.json({ message: "User not found" });
  }

  res.json(user);
};