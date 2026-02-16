import fs from "fs/promises";

export default class ProductManager {
  constructor(path) {
    this.path = path;
  }

  async saveProducts(products) {
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
  }

  async readProducts() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async readProductById(id) {
    const products = await this.readProducts();
    return products.find((p) => p.id === id);
  }

  async addProduct(product) {
    const products = await this.readProductsProducts();

    const newId =
      products.length > 0 ? products[products.length - 1].id + 1 : 1;

    const newProduct = {
      id: newId,
      title: product.title,
      description: product.description,
      code: product.code,
      price: product.price,
      status: product.status,
      stock: product.stock,
      category: product.category,
      thumbnail: product.thumbnail,
    };

    products.push(newProduct);
    await this.saveProducts(products);

    return newProduct;
  }

  async updateProduct(id, data) {
    const products = await this.readProducts();

    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    products[index] = {
      ...products[index],
      ...data,
      id,
    };

    await this.saveProducts(products);
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.readProducts();

    const newProducts = products.filter((p) => p.id !== id);

    if (products.length === newProducts.length) {
      return false;
    }

    await this.saveProducts(newProducts);
    return true;
  }
}
