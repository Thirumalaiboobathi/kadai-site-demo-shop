// The shop's content is what the AI agent edits. These tests keep it valid: if a change breaks the shape,
// the pull request shows a red check before the owner is ever asked to approve it.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const json = (f) => JSON.parse(readFileSync(new URL(`../content/${f}`, import.meta.url), "utf8"));
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const text = (v) => typeof v === "string" && v.trim().length > 0;

test("offers.json: list of offers with id, title, text, optional discount and date", () => {
  const { offers } = json("offers.json");
  assert.ok(Array.isArray(offers));
  for (const o of offers) {
    assert.ok(text(o.id) && text(o.title) && text(o.text), `offer needs id, title and text: ${JSON.stringify(o)}`);
    assert.ok(o.discount_percent === null || (Number.isFinite(o.discount_percent) && o.discount_percent >= 0 && o.discount_percent <= 100), `bad discount in ${o.id}`);
    assert.ok(o.valid_until === null || isDate(o.valid_until), `valid_until must be YYYY-MM-DD or null in ${o.id}`);
  }
  assert.equal(new Set(offers.map((o) => o.id)).size, offers.length, "offer ids must be unique");
});

test("products.json: id, name, price, colour, category; ids unique", () => {
  const { products } = json("products.json");
  assert.ok(Array.isArray(products) && products.length > 0);
  for (const p of products) {
    assert.ok(text(p.id) && text(p.name) && text(p.color) && text(p.category), `incomplete product ${JSON.stringify(p)}`);
    assert.ok(Number.isFinite(p.price_inr) && p.price_inr > 0, `price must be a positive number in ${p.id}`);
  }
  assert.equal(new Set(products.map((p) => p.id)).size, products.length, "product ids must be unique");
});

test("hours.json: opening and closing as HH:MM, opening before closing", () => {
  const h = json("hours.json");
  for (const k of ["opening", "closing"]) assert.match(h[k], /^([01]\d|2[0-3]):[0-5]\d$/, `${k} must be HH:MM`);
  assert.ok(h.opening < h.closing);
});

test("contact.json: shop name, phone and address", () => {
  const c = json("contact.json");
  for (const k of ["shop_name", "phone", "address"]) assert.ok(text(c[k]), `${k} is required`);
});

test("theme/colors.css: every colour variable is a hex colour", () => {
  const css = readFileSync(new URL("../theme/colors.css", import.meta.url), "utf8");
  const vars = Object.fromEntries([...css.matchAll(/--([a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  for (const k of ["brand", "brand-text", "bg", "card", "text", "muted", "accent"]) assert.match(vars[k] ?? "", /^#[0-9a-fA-F]{6}$/, `--${k} must be a #rrggbb colour`);
});
