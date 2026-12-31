export function calculateCartTotal(items = []) {
  return items.reduce((total, item) => {
    const price = Number(item.price);
    const quantity = Number(item.quantity ?? 1);
    if (!Number.isFinite(price) || !Number.isFinite(quantity) || price < 0 || quantity < 0) return total;
    return total + price * quantity;
  }, 0);
}
