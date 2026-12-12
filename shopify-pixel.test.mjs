import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

// Exercise the exact code merchants copy into Shopify.
const guide = readFileSync(new URL('./README.md', import.meta.url), 'utf8');
const source = guide.split('```javascript\n')[1].split('\n```')[0];
const saved = { order: { id: 'receipt', is_saved: true } };

async function checkout({ responses = [saved], title = 'Προϊόν', attributes = [] } = {}) {
    let completed;
    const calls = [];
    const errors = [];
    const denied = async () => { throw new Error('Storage unavailable'); };
    runInNewContext(source, {
        TextEncoder,
        analytics: { subscribe(name, callback) {
            assert.equal(name, 'checkout_completed');
            completed = callback;
        } },
        browser: { cookie: { get: denied }, localStorage: { getItem: denied } },
        console: { error: (...args) => errors.push(args) },
        fetch: async (url, options) => {
            calls.push({ url, ...options });
            const result = responses[calls.length - 1];
            if (result instanceof Error) throw result;
            if (typeof result === 'number') return { ok: false, status: result };
            return { ok: true, json: async () => result };
        },
    });
    await completed({ data: { checkout: {
        attributes,
        order: { id: '101' },
        totalPrice: { amount: '25.00', currencyCode: 'EUR' },
        lineItems: [{ title, quantity: 2, variant: { id: '42', price: { amount: '12.50' } } }],
    } } });
    return { calls, errors };
}

test('denied storage still delivers the order and signed click attribute', async () => {
    const { calls, errors } = await checkout({ attributes: [{ key: 'bp_click_token', value: 'signed' }] });
    assert.equal(errors.length, 0);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://www.bestprice.gr/api/order');
    const queue = JSON.parse(calls[0].body);
    assert.equal(queue[1][1].bp_click_token, 'signed');
    assert.equal(queue[1][1].bp_cookie_session, '');
    assert.equal(queue[3][1].orderId, '101');
    assert.equal(queue[3][1].productId, '42');
});

test('transient transport and receipt failures retry the same basket once without keepalive', async () => {
    for (const first of [new TypeError('quota'), 503, { order: { is_saved: false, error: 'ORDER_NOT_SAVED' } },
        { ...saved, userOrder: { retryable: true } }]) {
        const { calls, errors } = await checkout({ responses: [first, saved] });
        assert.equal(errors.length, 0);
        assert.deepEqual(calls.map(call => call.keepalive), [true, false]);
        assert.equal(calls[1].body, calls[0].body);
    }
    const failed = await checkout({ responses: [503, 503] });
    assert.equal(failed.calls.length, 2);
    assert.equal(failed.errors.length, 1);
});

test('a rejection or login prompt alone never counts as delivery', async () => {
    for (const first of [400, { error: { code: 18 } }, { userOrder: { should_login: true } },
        { order: { is_saved: false, error: 'No valid products in order' } }]) {
        const { calls, errors } = await checkout({ responses: [first] });
        assert.equal(calls.length, 1);
        assert.equal(errors.length, 1);
    }
});

test('large multibyte baskets bypass keepalive and preserve the cart session', async () => {
    const { calls, errors } = await checkout({
        title: 'α'.repeat(33000), attributes: [{ key: 'bp_cookie_session', value: 'gid' }],
    });
    assert.equal(errors.length, 0);
    assert.equal(calls[0].keepalive, false);
    assert.equal(JSON.parse(calls[0].body)[1][1].bp_cookie_session, 'gid');
});
