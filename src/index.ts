import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import db from "./config/db";
import ShoppingList from "./models/ShoppingList";
import shoppingRoutes from "./routes/shoppingRoutes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const publicDir = path.join(__dirname, "..", "public");
app.use(express.static(publicDir));
app.get("/", (_req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});
app.use("/api/shopping", shoppingRoutes);

async function startServer() {
    try {
        await db.connect();
        await ShoppingList.createCollection();
    } catch (erro) {
        console.error("Aviso: servidor iniciado sem MongoDB:", erro);
    }

    app.listen(3001, () => {
        console.log("Servidor rodando em http://localhost:3001");
    });
}

startServer().catch((erro) => {
    console.error("Erro ao iniciar o servidor:", erro);
});
