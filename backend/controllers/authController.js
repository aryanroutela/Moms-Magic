import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { tgUpsertVertex, tgQuery } from "../utils/tigergraph.js";

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export const signup = async (req, res) => {
  try {
    const { name, role, password } = req.body;
    
    if (!["ASHA", "Doctor", "Admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const id = uuidv4();
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    await tgUpsertVertex("User", id, {
      id: { value: id },
      name: { value: name },
      role: { value: role },
      password_hash: { value: password_hash }
    });

    res.status(201).json({
      id,
      name,
      role,
      token: generateToken(id, role),
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to register user", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { id, password } = req.body;
    
    // In TigerGraph, fetching a vertex directly: we need a query or REST call.
    // For simplicity, we assume we have a query or we just fetch vertex REST
    const response = await fetch(`${process.env.TIGERGRAPH_HOST}/restpp/graph/${process.env.TIGERGRAPH_GRAPHNAME}/vertices/User/${id}`, {
      headers: { Authorization: `Bearer ${process.env.TIGERGRAPH_TOKEN}` }
    });
    
    const data = await response.json();
    
    if (data.error || !data.results || data.results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    
    const user = data.results[0].attributes;
    const isMatch = await bcrypt.compare(password, user.password_hash);
    
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      id: user.id,
      name: user.name,
      role: user.role,
      token: generateToken(user.id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};