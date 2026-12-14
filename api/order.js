'use strict';

function formatVnd(n) {
  const rounded = Math.round(Number(n || 0));
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')} đ`;
}

function buildOrderMessage(order) {
  const lines = [
    `[ÉNN SWEET CAKE] ĐƠN ĐẶT BÁNH MỚI ${order.code}`,
    `Khách: ${order.customerName} — ${order.phone}`,
    `Giao: ${order.deliveryDate || 'Trong ngày'} (${order.slot || ''})`,
    `Khu vực: ${order.area || 'Quận 11'}`,
    `Địa chỉ: ${order.address}`,
    `Bánh: ${order.summaryText}`,
    `Tag/Thiệp: ${order.giftOption || 'Tag chúc mừng miễn phí'}`,
  ];
  if (order.note) {
    lines.push(`Lời chúc / Ghi chú: ${order.note}`);
  }
  lines.push(
    `Tổng tạm tính: ${formatVnd(order.subtotal)} (${order.freeshipEligible ? 'Đạt Freeship tối đa 40,000 đ' : 'Ship tính theo app'})`,
  );
  return lines.join('\n');
}

async function postJson(url, payload, headers = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: JSON.stringify(payload),
  });
  return res.ok;
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, error: 'Invalid JSON' }));
      return;
    }
  }

  if (!body || typeof body !== 'object' || !body.code || !body.customerName || !body.phone || !body.summaryText) {
    res.statusCode = 400;
    res.end(JSON.stringify({ ok: false, error: 'Missing required order fields' }));
    return;
  }

  const text = buildOrderMessage(body);
  const delivered = [];
  const errors = [];
  let configuredChannels = 0;

  const jobs = [];

  // 1. Zalo Webhook (Zalo OA / Make.com / n8n / Zapier bridge)
  if (process.env.ZALO_WEBHOOK_URL) {
    configuredChannels += 1;
    jobs.push(
      postJson(process.env.ZALO_WEBHOOK_URL, { text, order: body })
        .then((ok) => (ok ? delivered.push('zalo') : errors.push('zalo')))
        .catch(() => errors.push('zalo')),
    );
  }

  // 2. Telegram Bot (optional instant mobile notification)
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    configuredChannels += 1;
    const tgUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
    jobs.push(
      postJson(tgUrl, {
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text,
      })
        .then((ok) => (ok ? delivered.push('telegram') : errors.push('telegram')))
        .catch(() => errors.push('telegram')),
    );
  }

  // 3. Discord Webhook (optional)
  if (process.env.DISCORD_WEBHOOK_URL) {
    configuredChannels += 1;
    jobs.push(
      postJson(process.env.DISCORD_WEBHOOK_URL, { content: text })
        .then((ok) => (ok ? delivered.push('discord') : errors.push('discord')))
        .catch(() => errors.push('discord')),
    );
  }

  // 4. Google Sheets Apps Script Webhook (optional)
  if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
    configuredChannels += 1;
    jobs.push(
      postJson(process.env.GOOGLE_SHEETS_WEBHOOK_URL, { ...body, text })
        .then((ok) => (ok ? delivered.push('google_sheets') : errors.push('google_sheets')))
        .catch(() => errors.push('google_sheets')),
    );
  }

  await Promise.all(jobs);

  res.statusCode = 200;
  res.end(JSON.stringify({
    ok: true,
    code: body.code,
    configuredChannels,
    delivered,
    errors,
  }));
};
