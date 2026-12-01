const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

const product = { id: 1, stock: 1, reserved: 0 };

test('CURRENT BEHAVIOUR: check accepts qty 1 with one sellable unit', () => {
  assert.equal(inventory.check([product], [{ id: 1, qty: 1 }]).ok, true);
});

test('CURRENT BEHAVIOUR: check rejects qty 2 with one sellable unit', () => {
  assert.equal(inventory.check([product], [{ id: 1, qty: 2 }]).ok, false);
});

test('CURRENT BEHAVIOUR: check accepts qty 0 with one sellable unit', () => {
  assert.equal(inventory.check([product], [{ id: 1, qty: 0 }]).ok, true);
});

test('CURRENT BEHAVIOUR: check accepts qty 1 with stock 4 and reserved 3', () => {
  const heldProduct = { ...product, stock: 4, reserved: 3 };
  assert.equal(inventory.getSellableStock(heldProduct), 1);
  assert.equal(inventory.check([heldProduct], [{ id: 1, qty: 1 }]).ok, true);
});

test('CURRENT BEHAVIOUR: cancelling a pending order restores physical stock', () => {
  const orderedProduct = { ...product, stock: 5, reserved: 2 };
  const items = [{ id: 1, qty: 2 }];
  const order = { id: 1001, status: 'pending', paymentMode: 'cash', items };
  const db = { products: [orderedProduct], orders: [order] };

  inventory.reserve(db.products, items);
  assert.equal(orderedProduct.stock, 3);
  assert.equal(orders.cancel(db, order.id).ok, true);
  assert.equal(order.status, 'cancelled');
  assert.equal(orderedProduct.stock, 5);
  assert.equal(orderedProduct.reserved, 2);
});

test('selling the exact remainder and cancelling restores stock exactly once', () => {
  const orderedProduct = { ...product, stock: 4, reserved: 2 };
  const items = [{ id: 1, qty: 1 }, { id: 1, qty: 1 }];
  const order = { id: 1001, status: 'completed', paymentMode: 'cash', items };
  const db = { products: [orderedProduct], orders: [order] };

  assert.equal(inventory.check(db.products, [{ id: 1, qty: 2 }]).ok, true);
  assert.equal(inventory.check(db.products, items).ok, true);
  assert.equal(inventory.check(db.products, [...items, items[0]]).ok, false);
  inventory.reserve(db.products, items);
  assert.equal(orderedProduct.stock, 2);

  assert.equal(orders.cancel(db, order.id).ok, true);
  assert.equal(orderedProduct.stock, 4);
  assert.equal(orders.cancel(db, order.id).ok, false);
  assert.equal(orderedProduct.stock, 4);
  assert.equal(orderedProduct.reserved, 2);
});
