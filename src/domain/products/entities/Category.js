export class Category {
  constructor({ id, title, icon, accent = '#88a97a' }) {
    this.id = id;
    this.title = title;
    this.icon = icon;
    this.accent = accent;
  }

  static fromPlain(data) {
    return new Category(data);
  }
}