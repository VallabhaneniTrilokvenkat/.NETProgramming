export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public getItem(index: number): T {
    if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
      throw new Error("Storage index is out of range.");
    }
    return this.items[index];
  }

  public getAllItems(): T[] {
    return [...this.items];
  }
}