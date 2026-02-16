import fs from "fs/promises";

export default class CartsManager {
  constructor(path) {
    this.path = path;
  }

  async saveCarts(carts) {
    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
  }

  async readCarts() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async readCartById(id) {
    try {
      const carts = await this.readCarts();
      return carts.find((c) => c.id === id).cartProducts;
    } catch (error) {
      return {
        error: "Carrito no encontrado",
      };
    }
  }

  async addCart() {
    const carts = await this.readCarts();
    const newIdCart = carts.length > 0 ? carts[carts.length - 1].id + 1 : 1;
    const newCart = {
      id: newIdCart,
      cartProducts: [],
    };

    carts.push(newCart);
    await this.saveCarts(carts);

    return newCart;
  }

  async addProductcart(cid, pid) {
    try {
      const carts = await this.readCarts();
      const cartIndex = carts.findIndex((c) => c.id === cid);
      if (cartIndex === -1) {
        throw new Error("Carrito no encontrado");
      }
      const cart = carts[cartIndex];

      const productIndex = cart.products.findIndex((p) => p.product === pid);
      if (productIndex !== -1) {
        cart.cartProducts[productIndex].quantity += 1;
      } else {
        cart.products.push({
          product: pid,
          quantity: 1,
        });
      }
    } catch (error) {}
  }
}
