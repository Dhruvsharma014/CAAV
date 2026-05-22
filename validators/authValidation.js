const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().min(3, "Name should be atleast 3 character"),
  email: z.string().email("Invalid Email"),
  password: z.string().min(5, "Password should be atleast 5 character"),
});
const loginSchema = z.object({
  email: z.string().email("Invalid Email"),
  password: z.string().min(5, "Password should be atleast 5 character"),
});
module.exports = { registerSchema, loginSchema };
