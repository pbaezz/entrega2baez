import { Router } from "express";
import CartsManager from "../managers/cartsManager.js";

const router = Router();
const manager = new CartsManager("./src/data/carts.json");

router.post("/", async (req, res) => {
  const newCart = await manager.addCart(req.body);
  res.status(201).json(newCart);
});

router.get("/:cid", async (req, res) => {
  const id = Number(req.params.cid);
  const cart = await manager.readCartById(id);

  if (!cart) {
    return res.status(404).json({
      error: "Carrito no encontrado",
    });
  }

  res.json(cart);
});

router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const updatedCart = await manager.addProductcart(cid, pid);

    res.json({
      message: "Producto agregado al carrito",
      cart: updatedCart,
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

export default router;
