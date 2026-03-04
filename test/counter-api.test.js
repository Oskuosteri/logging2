const request = require('supertest');
const { expect } = require('chai');
const { app } = require('../src/main');
const counter = require('../src/counter');

describe('Tally Counter API', () => {
  beforeEach(() => {
    counter._set(0);
  });

  it('GET /counter-read returns current count', async () => {
    counter._set(5);
    const res = await request(app).get('/counter-read').expect(200);
    expect(res.body).to.deep.equal({ count: 5 });
  });

  it('GET /counter-increase increases by one', async () => {
    const r1 = await request(app).get('/counter-increase').expect(200);
    expect(r1.body.count).to.equal(1);

    const r2 = await request(app).get('/counter-increase').expect(200);
    expect(r2.body.count).to.equal(2);
  });

  it('GET /counter-reset resets to zero', async () => {
    await request(app).get('/counter-increase').expect(200);
    await request(app).get('/counter-increase').expect(200);

    const res = await request(app).get('/counter-reset').expect(200);
    expect(res.body).to.deep.equal({ count: 0 });

    const read = await request(app).get('/counter-read').expect(200);
    expect(read.body.count).to.equal(0);
  });
});