const User = require("../models/user");
const bcrypt = require('bcryptjs')
const { registerSchema, loginSchema } = require("../validators/authValidation");
const tokenGeneration = require("../utils/tokenGeneration");
const registerUser = async (req, res, next) => {
  const { name, email, password}= registerSchema.parse(req.body);
  const isExists = await User.findOne({email});
  if (isExists) {
  return   res.status(409).json({ success: false, message: "Already is User" });
  }
  const user = await User.create({ name, email, password,role:"user" });
  res.status(201).json({ success: true, message: "User is registered" });
};
const loginUser = async (req, res, next) => {
  const { email, password } = loginSchema.parse(req.body);
  const isExists = await User.findOne({ email });
  if (!isExists) {
  return  res.status(400).json({ success: false, message: "User is not Register" });
  }
  const passwordCheck = await bcrypt.compare(password, isExists.password);
  if (!passwordCheck) {
  return  res.status(400).json({ success: false, message: "Password is wrong" });
  }
  const token = tokenGeneration(isExists._id);

  res.status(201).json({ success: true, message: "User is Login", isExists,token });
};

module.exports = { registerUser, loginUser };
