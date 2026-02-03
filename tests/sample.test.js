const http = require('http');
const server = require('../index');
const fetch = require('node-fetch');

let url;
beforeAll(() => {
  const address = server.address();
  const port = address && address.port ? address.port : 3000;
  url = `http://127.0.0.1:${port}/`;
});

afterAll(done => {
  server.close(done);
});

test('GET / returns JSON status ok', async () => {
  const res = await fetch(url);
  expect(res.status).toBe(200);
  const body = await res.json();
  expect(body).toHaveProperty('status', 'ok');
});
