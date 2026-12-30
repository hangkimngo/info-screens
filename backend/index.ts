import express from "express";
import { createServer, Server } from "node:http";

const app = express();
const httpServer = createServer(app);

const PORT = 3000;

httpServer.listen(PORT, "localhost", () => {
    console.log(`Server Running at http://localhost:${PORT}`);
})