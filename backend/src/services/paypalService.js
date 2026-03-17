import { env } from '../config/env.js';

function paypalBaseUrl() {
  return env.paypalEnv === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
}

function requirePaypalCreds() {
  if (!env.paypalClientId || !env.paypalClientSecret) {
    const err = new Error('PayPal credentials not configured');
    err.status = 500;
    throw err;
  }
}

async function getAccessToken() {
  requirePaypalCreds();
  const basic = Buffer.from(`${env.paypalClientId}:${env.paypalClientSecret}`).toString('base64');

  const res = await fetch(`${paypalBaseUrl()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!res.ok) {
    const text = await res.text();
    const err = new Error('Failed to get PayPal access token');
    err.status = 502;
    err.details = text;
    throw err;
  }

  const json = await res.json();
  return json.access_token;
}

export async function createPaypalOrder({ amountInr, referenceId }) {
  const token = await getAccessToken();

  const res = await fetch(`${paypalBaseUrl()}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: referenceId,
          amount: {
            currency_code: 'INR',
            value: Number(amountInr).toFixed(2),
          },
        },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    const err = new Error('Failed to create PayPal order');
    err.status = 502;
    err.details = text;
    throw err;
  }

  return await res.json();
}

export async function capturePaypalOrder({ paypalOrderId }) {
  const token = await getAccessToken();

  const res = await fetch(`${paypalBaseUrl()}/v2/checkout/orders/${paypalOrderId}/capture`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const text = await res.text();
    const err = new Error('Failed to capture PayPal order');
    err.status = 502;
    err.details = text;
    throw err;
  }

  return await res.json();
}

