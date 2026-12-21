import test from 'node:test';
import assert from 'node:assert/strict';
import { api, ApiError } from '../lib/api/client.ts';

test('customer search encodes the query and returns results', async t => {
  let url;
  t.mock.method(globalThis, 'fetch', async input => {
    url = String(input);
    return Response.json([{ id:'c1', name:'Ayu', nickname:'Ayu', phone:'+628123456789', birthday:'2000-01-01' }]);
  });
  const customers = await api.customers.list('Ayu Putri');
  assert.equal(url, '/api/customers?q=Ayu+Putri');
  assert.equal(customers[0].id, 'c1');
});

test('transaction creation sends the order and handles API errors', async t => {
  let body;
  t.mock.method(globalThis, 'fetch', async (_input, options) => {
    body = JSON.parse(options.body);
    return Response.json({ error:'Nominal pembayaran masih kurang.' }, { status:400 });
  });
  const order = { requestId:'r1', items:[{ drinkId:'latte', temperature:'Hot', size:240, shots:0, quantity:1 }], customerId:null, method:'Cash', received:1000 };
  await assert.rejects(api.transactions.create(order), error => error instanceof ApiError && error.status === 400);
  assert.deepEqual(body, order);
});

test('connection failures are reported consistently', async t => {
  t.mock.method(globalThis, 'fetch', async () => { throw new TypeError('offline'); });
  await assert.rejects(api.menus.list(), error => error instanceof ApiError && error.status === 0);
});
