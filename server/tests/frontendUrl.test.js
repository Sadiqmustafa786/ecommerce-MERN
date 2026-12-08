import test from "node:test";
import assert from "node:assert/strict";

import { getFrontendUrl } from "../utils/frontendUrl.js";

test("production ignores a localhost frontend URL", () => {
  assert.equal(
    getFrontendUrl({
      NODE_ENV: "production",
      FRONTEND_URL: "http://localhost:5173/",
    }),
    "https://ecommerce-mern-yhn5.vercel.app",
  );
});

test("production uses a configured non-local frontend URL", () => {
  assert.equal(
    getFrontendUrl({
      NODE_ENV: "production",
      FRONTEND_URL: "https://shop.example.com/",
    }),
    "https://shop.example.com",
  );
});

test("development keeps the configured local frontend URL", () => {
  assert.equal(
    getFrontendUrl({
      NODE_ENV: "development",
      FRONTEND_URL: "http://localhost:5173/",
    }),
    "http://localhost:5173",
  );
});
