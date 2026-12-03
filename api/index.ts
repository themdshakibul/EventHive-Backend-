import type { Request, Response } from "express";
import app from "../src/app.js";
import { initDB } from "../src/db/index.js";

let databaseInitialization: Promise<void> | undefined;

const initializeDatabase = () => {
  if (!databaseInitialization) {
    databaseInitialization = initDB().catch((error: unknown) => {
      databaseInitialization = undefined;
      throw error;
    });
  }

  return databaseInitialization;
};

export default async function handler(req: Request, res: Response) {
  try {
    await initializeDatabase();
  } catch (error: unknown) {
    console.error("Database initialization failed", error);
    res.status(503).json({
      success: false,
      message: "Database initialization failed",
    });
    return;
  }

  app(req, res);
}
