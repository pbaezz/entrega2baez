import { promises as fs } from "fs";
import { json } from "stream/consumers";

export default class ProductsManager {
  constructor() {
    this.path = "./products.json";
    this.prod = [];
  }

  readProducts = async () => {
    const result = await fs.readFile(this.path, "utf-8");
    return JSON.parse(result);
  };

  addProduct = async (
    title,
    description,
    code,
    price,
    status,
    stock,
    category,
    thumbnail,
  ) => {
    const newProduct = {
      id: ProductsManager.#products.length
        ? ProductsManager.#products[ProductsManager.#products.length - 1].id + 1
        : 1,
      title,
      description,
      code,
      price,
      status,
      stock,
      category,
      thumbnail,
    };
    this.prod.push(newProduct);
    await fs.writeFile(this.path, JSON.stringify(this.prod));
  };

  getproducts = async () => {
    const products = await this.readProducts();
    console.log(products);
  };
}
