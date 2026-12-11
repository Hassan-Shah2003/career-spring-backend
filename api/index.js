// import { app } from "../app.js";
import { app } from "../app.js";
import { connectDB } from "../config/db/db.js";
// import { connectDB } from "../config/db/db.js";

let dbReady;

export default async function handler(req, res) {
  dbReady ??= connectDB();
  await dbReady;
  return app(req, res);
}