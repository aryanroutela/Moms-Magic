import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { createUser, getUser } from "../services/tigergraphService.js";
import { generateToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const userId = uuidv4();

    await createUser({
      userId,
      name,
      email,
      password: hashed,
      role
    });

    res.json({ message: "User registered", userId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { userId, password } = req.body;

    const response = await getUser(userId);

    const user = response.data.results[0].attributes;

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken({
      userId,
      role: user.role
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};