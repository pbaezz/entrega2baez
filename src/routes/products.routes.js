import { Router } from "express";
import ProductManager from "../managers/productsManager.js";

const router = Router();
const manager = new ProductManager("./src/data/products.json");

router.get("/", async (req, res) => {
  const products = await manager.readProducts();
  res.json(products);
});

router.get("/:pid", async (req, res) => {
  const id = Number(req.params.pid);
  const product = await manager.readProductById(id);

  if (!product) {
    return res.status(404).json({
      error: "Producto no encontrado",
    });
  }

  res.json(product);
});

router.post("/", async (req, res) => {
  const newProduct = await manager.addProduct(req.body);
  res.status(201).json(newProduct);
});

router.put("/:pid", async (req, res) => {
  const id = Number(req.params.pid);
  const updated = await manager.updateProduct(id, req.body);

  if (!updated) {
    return res.status(404).json({
      error: "Producto no encontrado",
    });
  }

  res.json(updated);
});

router.delete("/:pid", async (req, res) => {
  const id = Number(req.params.pid);
  const deleted = await manager.deleteProduct(id);

  if (!deleted) {
    return res.status(404).json({
      error: "Producto no encontrado",
    });
  }

  res.json({ message: "Producto eliminado" });
});

export default router;
