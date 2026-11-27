import bcrypt from "bcryptjs";
import { ICreateUser } from "./auth.interface";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";

const createUserIntoDb = async (payload: ICreateUser) => {
  const { name, email, password, role } = payload;
  const hashPassword = await bcrypt.hash(password, 10);
  const query = `INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
    `;
  const result = await pool.query(query, [name, email, hashPassword, role]);

  delete result.rows[0].password;

  return result.rows[0];
};

const logInUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;
  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,[email],
  );

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);

  delete user.rows[0].password;

  if (user.rowCount === 0) {
    throw new Error("user not found");
  } else if (!matchPassword) {
    throw new Error("Invalid Credential Provide");
  }

  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };

  const accessToken = jwt.sign(jwtPayload, config.jwtSecret, {
    expiresIn: "7d",
  });

  return {
    accessToken,
    user: user.rows[0],
  };
};

export const authService = {
  createUserIntoDb,
  logInUserIntoDB,
};
