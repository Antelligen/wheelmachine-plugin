---
name: wheelmachine-open-apps
description: Turn on and open the apps a Wheelmachine machine carries - a desktop, a code editor, an agent's own page, agents in its terminal. Use it to give a person a desktop or a code editor in their browser, or to show them something on the machine's screen.
---

# Open a machine's apps

1. `list_apps` names the apps a machine carries and whether each is on. A new machine has the desktop, the local cloud
   and the code editor on; the AI apps and Ollama are not in it (`added` false, with their size in `bytes`) until they are
   turned on, which adds them. `list_new_machine_apps` shows which are added to the account's new machines, and
   `set_new_machine_app` adds one to every machine the account makes from then on; `turn_app_on` adds one to this machine.
   The code editor is always on.
2. `turn_app_on` turns one on, which may take up to a minute, or up to three for an AI app it adds first. A web app
   answers a `link` that lets one browser in once, within five minutes. Give the link to the person, and do not keep it.
   An app with a token of its own answers it this once, in `token`.
3. `open_app` makes a fresh link to a web app that is on. Each call makes a new link. `access_s` is how long that browser
   may reach the app.

- `show_app` opens an app on the machine's own desktop, for a person who watches the machine's screen in the dashboard. It
  may take up to two minutes. To see and work that desktop yourself, see the wheelmachine-desktop skill.
- `turn_app_off` frees the machine's memory, and takes an AI app out of the machine; its own settings stay for when it is
  added again. An agent's session ends with it. The code editor cannot be turned off.
- In a person's machine, not a sandbox, you add and remove its AI apps only with the leave its person gives on the
  machine's Apps page, and nothing else of the machine's that way. The person sees each, such as "Codex added Ollama", and
  can undo it for 24 hours. When it is refused (`forbidden`), ask the person, or work in a sandbox of the machine.
- An agent with `keys_changed` true began its session before the machine's AI keys changed: turn it off and on again to
  start it with them, in a new session.
