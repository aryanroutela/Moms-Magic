import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const tg = axios.create({
  baseURL: `${process.env.TG_BASE_URL}/restpp`,
  headers: {
    Authorization: `Bearer ${process.env.TG_TOKEN}`
  }
});

// Naya User Banane ke liye
export const createUser = async (user) => {
  const body = {
    vertices: {
      User: {
        [user.userId]: {
          name: user.name,
          email: user.email,
          password: user.password,
          role: user.role
        }
      }
    }
  };

  return tg.post(`/graph/${process.env.TG_GRAPH}`, body);
};

// Function to get Usser Profile
export const getUser = async (userId) => {
  return tg.get(
    `/graph/${process.env.TG_GRAPH}/vertices/User/${userId}`
  );
};