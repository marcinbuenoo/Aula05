import { Router } from "express";
import ShoppingList from "../models/ShoppingList";

const router = Router();

router.get("/", async (_req, res) => {
    try {
        const items = await ShoppingList.find().sort({ createdAt: -1 });
        return res.json(items);
    } catch (erro) {
        console.error("Erro ao listar itens:", erro);
        return res.status(500).json({ error: "Erro ao listar itens" });
    }
});

router.post("/", async (req, res) => {
    try {
        const { nome, valor } = req.body ?? {};
        const valorNumber = typeof valor === "string" ? Number(valor) : valor;
        if (!nome || typeof nome !== "string" || Number.isNaN(valorNumber)) {
            return res.status(400).json({ error: "Campos obrigatorios: nome (string), valor (number)" });
        }

        const item = await ShoppingList.create({ nome, valor: valorNumber });
        return res.status(201).json(item);
    } catch (erro) {
        console.error("Erro ao criar item:", erro);
        return res.status(500).json({ error: "Erro ao criar item" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, valor } = req.body ?? {};
        const valorNumber = typeof valor === "string" ? Number(valor) : valor;
        if (!nome || typeof nome !== "string" || Number.isNaN(valorNumber)) {
            return res.status(400).json({ error: "Campos obrigatorios: nome (string), valor (number)" });
        }

        const item = await ShoppingList.findByIdAndUpdate(
            id,
            { nome, valor: valorNumber },
            { new: true, runValidators: true }
        );

        if (!item) return res.status(404).json({ error: "Item nao encontrado" });
        return res.json(item);
    } catch (erro) {
        console.error("Erro ao atualizar item:", erro);
        return res.status(500).json({ error: "Erro ao atualizar item" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await ShoppingList.findByIdAndDelete(id);
        if (!deleted) return res.status(404).json({ error: "Item nao encontrado" });
        return res.status(204).send();
    } catch (erro) {
        console.error("Erro ao remover item:", erro);
        return res.status(500).json({ error: "Erro ao remover item" });
    }
});

export default router;
