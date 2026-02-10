export default class CartsManager {
  static #carts = [];

  static createCart(cartObject) {
    const { product, quantity } = cartObject;

    if (!quantity) return console.error("cantidad requerida");

    const cart = {
      id: CartsManager.#carts.length
        ? CartsManager.#carts[CartsManager.#carts.length - 1].id + 1
        : 1,
      product,
      quantity,
    };
    CartsManager.#carts.push(cart);
    console.log("Cart created successfully");
  }
}
