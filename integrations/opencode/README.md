# Wheelmachine for OpenCode (V2 integration preview)

The adapter is a native OpenCode V2 server plugin which adds Wheelmachine’s remote OAuth MCP server from its official HTTPS endpoint when there is no existing Wheelmachine configuration. It preserves any user-defined server, including its disabled and authentication settings. The default OAuth scope is **`cloud:machines:read`**. The adapter itself runs no local commands, creates no credentials, and starts no cloud machines.

This is a candidate integration: unit tests use a mock of the documented V2 plugin context, not a running OpenCode client. Real client loading, authentication, and tool execution must be verified before release or an official ecosystem listing.

## Install and authenticate

For development, use a locally checked-out copy of this repository (on its integration review branch) in OpenCode V2. Add the adapter directory to the `plugins` array of your existing `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/absolute/path/to/wheelmachine-plugin/integrations/opencode"]
}
```

After release, OpenCode also supports Git package paths with a full reviewed commit pin:
`opencode plugin add 'github:Antelligen/wheelmachine-plugin#<reviewed-commit>::path:integrations/opencode'`.

Restart OpenCode and run `opencode mcp list`. To connect to your account, run `opencode mcp auth wheelmachine` or select the server in `/mcps`. Approve only the scope you intend to grant in the browser.

For a direct configuration instead of the adapter, add the following server under `mcp.servers` in V2. This is also useful when deliberately selecting a different set of scopes.

```json
{
  "mcp": {
    "servers": {
      "wheelmachine": {
        "type": "remote",
        "url": "https://api.wheelmachine.ai/mcp",
        "oauth": {
          "scope": "cloud:machines:read"
        }
      }
    }
  }
}
```

OpenCode V1 uses the documented flat `mcp.wheelmachine` key; use direct configuration rather than this V2-only plugin:

```json
{
  "mcp": {
    "wheelmachine": {
      "type": "remote",
      "url": "https://api.wheelmachine.ai/mcp",
      "oauth": {
        "scope": "cloud:machines:read"
      }
    }
  }
}
```

Machine reads are the default. If you need to create, execute or manage remote machines, explicitly configure the necessary OAuth scopes using the official documentation and authorize them in your account first. Never put access tokens in a repository. Cloud machines are metered; get authorization for chargeable or destructive operations and clean up disposable resources. The adapter does not change OpenCode tool permission settings.

The project’s existing Wheelmachine skills remain available for deliberate installation from the [plugin repository](https://github.com/Antelligen/wheelmachine-plugin); use OpenCode’s normal skill discovery paths. The adapter does not copy or automatically install skills.

## Test (no secrets or charges)

```sh
cd integrations/opencode
npm test
```

The five tests verify exact endpoint and scope, idempotence, existing configuration preservation, unrelated servers untouched, and no direct network call. These tests do not start any remote resources. Real client acceptance should next verify the plugin loads and the server is listed in an isolated OpenCode profile, the authentication prompt requests only the intended scope, and a read-only machine listing succeeds with a dedicated test account.

## Links

- [OpenCode V2 plugin API](https://opencode.ai/docs/build/plugins/server)
- [OpenCode MCP configuration](https://opencode.ai/docs/mcp-servers/)
- [Wheelmachine MCP documentation](https://docs.wheelmachine.ai/mcp.html)
- [Support](https://wheelmachine.ai/contact/)
- [Privacy policy](https://wheelmachine.ai/privacy/)
- License: Apache-2.0 (repository LICENSE).
