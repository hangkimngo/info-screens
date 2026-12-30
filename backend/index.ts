import express from "express";
import { createServer, Server } from "node:http";

const app = express();
const httpServer = createServer(app);

