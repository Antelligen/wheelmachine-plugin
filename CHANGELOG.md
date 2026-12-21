# Changelog

Wheelmachine's plugin and Gemini CLI extension: its MCP server, set up in one step, and skills for its tools. Each
release is tagged `plugin-v<version>`.

## 0.7.0

- The `repositories` skill says what an agent sees of the account's code and how a team gets a repository: `list_code` and
  `list_team_repositories`; `ask_for_repository`, a member's ask in an organisation, which a person above them decides; and
  `make_repository`, which makes a new private repository on GitHub or GitLab and gives it to a team at once, for an
  organisation's owners and admins or a person in their own account. In a person's own account, a connection gives their
  teams every repository it reaches.
- The skills no longer speak of hardware beyond a machine's size: no machine is made with any.
- `create_machine` takes `root`: its commands and terminals run as root unless one asks for its user, and `run_command`'s
  `root` left out runs as the machine runs them. `create_sandbox` takes `root` and `disk_gb`, a bigger disk than its machine's,
  up to 100 GB. The skills say so, and that a machine's system is on its own disk, kept through pause and stop.
- `apply_sandbox` lands at once, all of it or none, and the commits arrive as commits. Where files clash nothing lands, and the new
  `update_sandbox` brings the machine's files into the sandbox, marked where they clash, to fix and apply again. The person can
  undo an apply for 24 hours.
- The `work-in-a-sandbox` skill and GEMINI.md say how `create_sandbox` copies a machine: its running programs too where that is
  quick, or as `copy` (`auto`, `files` or `live`) says, with the answer saying which it was and how. One still being made when
  `wait_s` ends answers `starting`, goes on being made, and runs once it is ready; a refusal says why.
- The `open-apps` skill and GEMINI.md say that the AI apps and Ollama are added to a machine when they are wanted:
  `turn_app_on` adds one first, `turn_app_off` takes it out with its settings kept, and in a person's machine an agent adds
  and removes them only with its person's leave, which the person can undo for 24 hours.

## 0.6.0

- Agents work in sandboxes. A new skill, `work-in-a-sandbox`, teaches `create_sandbox`, `sandbox_changes`, `save_sandbox`,
  `rewind_sandbox`, `apply_sandbox`, `delete_sandbox`, `list_sandbox_saves` and `list_sandboxes`: change a person's dev
  machine in a copy, move the changes in when they are right, what a conflict looks like and what to do with it, and what
  an agent sees when its key may not apply them.
- A new skill, `long-jobs`, teaches `start_job`, `get_job` and `stop_job` for work that may run past 10 minutes.
- A new skill, `move-files`, teaches `upload_link` and `download_link` for binary or large files and whole folders.
- The skills for running commands, copies and clean-up now say to work in a sandbox where the machine is a person's dev machine.

## 0.5.0

- You sign in through your browser, and the plugin asks for no key. Each agent opens Wheelmachine in your browser, you choose
  Allow, and it is connected: the README gives each agent's line for it.
- No agent's file names a key any more. A key you gave an earlier version is no longer used: sign in, or add the server
  yourself with the key's header, as the README's "With a key instead" says. That is the way for CI, or a computer where no
  browser can open.
- The skills say what an agent signed in this way holds: it never gives machines secrets, and `whoami` names its scopes.

## 0.4.0

- An agent opens the pull request itself. A new skill, `pull-requests`, teaches `list_repositories` and `open_pull_request`: what each
  host answers and what each refusal means. The rule file and the extension's context name them too.

## 0.3.0

- The skill for a machine's desktop says more of what the docs say: how far a picture can be drawn down before a model misreads
  places, which `format` to ask for, that a paused machine is woken and charged for a picture or a click, who may work a screen,
  and how much one call and one key may do.
- The README gives three things to ask your agent, and says what the plugin runs and sends. The `.codex-plugin` manifest
  carries what a directory of plugins reads: a short description of at most 30 characters, a category, a support address,
  the three things to ask and a square icon; its marketplace lists the plugin under the same category. `assets/logo.png`, the
  mark on a white plate, is for a directory that asks for a logo on one.
- The README names the dashboard's Agents page, where a key for the plugin is made.

## 0.2.0

- The plugin has a repository of its own, `Antelligen/wheelmachine-plugin`. Add its marketplace at this address: the plugin's
  files leave `Antelligen/wheelmachine`.
- The plugin comes for two more agents, the ones that look for `.codex-plugin` and `.cursor-plugin`: the same MCP server and
  the same skills, with the API key read from `WHEELMACHINE_API_KEY`, as those two cannot ask for it.
- One skill became nine, one task each: make machines, run commands, fork and back up, open apps, work a desktop, secrets and
  internet, clean up, a failed call, and working with a repository.
- The skill for a repository teaches an agent never to ask for a Git token: plain https git works with no token in the
  machine, a branch is pushed and a person opens the pull request or merge request, and each of git's refusals says what to
  do.
- The Gemini CLI extension waits the 10 minutes a command may run.
- The plugin names its privacy policy, and carries our mark as an icon.

## 0.1.0

The first public release.

- The plugin's marketplace, `wheelmachine`, with one plugin: the MCP server at `https://api.wheelmachine.ai/mcp`, with
  the API key asked for once and kept as a secret, and a skill that teaches an agent to make, fork and run machines and
  open their apps.
- The same as a Gemini CLI extension, with its context file.
