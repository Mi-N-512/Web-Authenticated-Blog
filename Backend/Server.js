import https from "node:https";
import fs from "node:fs";
import express from "express";
import cors from "cors";
import { connect } from "./db/db.js";
import { required } from "./config.js";
import user from "./Auth/user.js";
import index from "./Models/index.js";
const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000" }));
app.use(express.json());
app.use(user);
app.use(index);
const server = https.createServer({
    key: fs.readFileSync(required("TLS_KEY_PATH")),
    cert: fs.readFileSync(required("TLS_CERT_PATH"))
}, app);
await connect();
server.listen(Number(process.env.PORT || 8888), () => console.log("Blog HTTPS server listening"));
