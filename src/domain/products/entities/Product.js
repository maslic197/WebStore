export class Product {
  constructor({ id, title, price, oldPrice = null, code, badge = null, promo = null, color = '#dbe7f5', imageUrl = null, description = null, specifications = null }) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.oldPrice = oldPrice;
    this.code = code;
    this.badge = badge;
    this.promo = promo;
    this.color = color;
    this.imageUrl = imageUrl;
    this.description = description;
    this.specifications = specifications;
  }

  static fromPlain(data) {
    return new Product(data);
  }

  get hasDiscount() {
    return typeof this.oldPrice === 'number' && this.oldPrice > this.price;
  }
}