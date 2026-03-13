import mongoose, { Document, Schema } from "mongoose";

export interface ShoppingDocument extends Document {
    nome: string;
    valor: number;
}

const ShoppingSchema = new Schema<ShoppingDocument>(
    {
        nome: { type: String, required: true, trim: true },
        valor: { type: Number, required: true, min: 0 },
    },
    {
        timestamps: true,
        collection: "shoppingitems",
    }
);

const ShoppingList = mongoose.model<ShoppingDocument>("ShoppingItem", ShoppingSchema);

export default ShoppingList;
