export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.getByText(name).first().click();
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByText('Cart').click();
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const item = this.page.getByText(name)
    await item.getByRole('button', { "name": 'Remove' }).click();
    // END
  }

  async clear() {
    // BEGIN
    // END
  }
}

