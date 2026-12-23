import test from "node:test";
import assert from "node:assert/strict";
import plugin, { MCP_NAME, MCP_URL, DEFAULT_SCOPE } from "./server.js";

function harness(initial = []) {
  const servers = new Map(initial);
  const writes = [];
  const editor = {
    get: name => servers.get(name),
    set(name, value) {
      writes.push([name, value]);
      servers.set(name, value);
    },
    update() { throw new Error("Unexpected update"); },
    remove() { throw new Error("Unexpected remove"); }
  };
  const registered = [];
  return {
    servers, writes, registered, editor,
    ctx: { mcp: { async transform(fn) { registered.push(fn); fn(editor); } } }
  };
}

test("V2 adapter registers only the fixed HTTPS endpoint and read scope", async () => {
  const h = harness();
  await plugin.setup(h.ctx);
  assert.equal(plugin.id, "wheelmachine");
  assert.equal(MCP_URL, "https://api.wheelmachine.ai/mcp");
  assert.equal(DEFAULT_SCOPE, "cloud:machines:read");
  assert.deepEqual(h.writes, [["wheelmachine", {
    type: "remote",
    url: "https://api.wheelmachine.ai/mcp",
    oauth: { scope: "cloud:machines:read" }
  }]]);
  assert.equal(h.registered.length, 1);
});

test("replaying registered transform is idempotent", async () => {
  const h = harness();
  await plugin.setup(h.ctx);
  h.registered[0](h.editor);
  assert.equal(h.writes.length, 1);
});

test("existing Wheelmachine config is preserved, including disabled state", async () => {
  const existing = { type: "remote", url: MCP_URL, disabled: true, oauth: false };
  const h = harness([[MCP_NAME, existing]]);
  await plugin.setup(h.ctx);
  assert.equal(h.servers.get(MCP_NAME), existing);
  assert.equal(h.writes.length, 0);
});

test("unrelated server records are untouched", async () => {
  const other = { type: "remote", url: "https://example.test/mcp" };
  const h = harness([["other", other]]);
  await plugin.setup(h.ctx);
  assert.equal(h.servers.get("other"), other);
  assert.equal(h.writes.length, 1);
  assert.equal(h.servers.size, 2);
});

test("registration alone cannot make outbound calls or start a cloud machine", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = () => { throw new Error("Unexpected network call"); };
  try {
    const h = harness();
    await plugin.setup(h.ctx);
    assert.equal(h.writes.length, 1);
  } finally { globalThis.fetch = original; }
});
