import "dotenv/config";
import express from "express";
import { createServer } from "node:http";

const app = express();
const httpServer = createServer(app);

const PORT = Number(process.env.PORT ?? 3000);

app.get("/", (_req, res) => {
    res.send("Received");
})

httpServer.listen(PORT, "localhost", () => {
    console.log(`Server Running at http://localhost:${PORT}`);
})