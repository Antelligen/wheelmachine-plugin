---
name: wheelmachine-make-machines
description: Make Wheelmachine machines - computers in the cloud, made usually in about a second and paid by the second - and find them again. Use it when work needs a machine of its own, to build or test code away from this computer or run something long, or to choose a machine's size, team or region.
---

# Make a machine

The `wheelmachine` MCP tools reach the account the person signed in to in their browser, or that of the API key they were
set up with. `whoami` names the account, the scopes and projects the sign-in or the key holds there, and whether the account
can spend.

To change a machine that is a person's dev machine, make a sandbox of it rather than a change in it: see the
wheelmachine-work-in-a-sandbox skill.

1. When one may already be there, look first: `list_machines`, by `labels`, `state` or `project`.
2. `create_machine` with a `name` and `labels` you will find it by again, such as `{"task": "fix-login-test"}`. Every
   argument may be left out. It answers once the machine runs, usually in about a second.
3. If it answers with `state` `starting`, follow it with `get_machine` until it is `running`. One that never comes up
   says `failed`, and `failure` says why.

A machine is named by its id (`m_...`) or its name in every tool.

## What you can ask for

- `size`: its size by its ID, at that size's price - `ultra-1x-2gb`, `ultra-2x-4gb`, `ultra-4x-8gb`, `ultra-8x-16gb`,
  `standard-8x-2gb` or `standard-8x-4gb` - in place of `cpus`.
- `cpus`: 1, 2, 4 or 8, Ultra with 2 GB of memory each. Left out, 2.
- `project`: its team, by id (`prj_...`) or name; the account's first when left out. A machine reaches the repositories
  its team was given, so make it in that team.
- `region`: an id from `list_regions`, to run near. The machine's `location` says where it actually runs.
- `sleep_when_idle` and `idle_after_s`: a machine pauses by itself once it is idle - nothing has reached it for
  `idle_after_s`, 30 minutes unless you say otherwise and never less (1800 to 86400 seconds), and its programs have been
  quiet as long - and wakes for the next command. Give `sleep_when_idle` false only for work that must keep running
  unwatched: it runs, charged, until it is paused or stopped.
- `desktop`: true turns its desktop on behind the answer, for a first picture of it to find ready. See the
  wheelmachine-desktop skill.
- `root`: true runs its commands and terminals as root unless one asks for its user (`run_command` with `root` false). Its
  user has `sudo` either way. Its disk is 20 GB, its whole system on it: what you install stays through pause and stop.
- `secrets` and `network`: what its commands get, and what it may reach on the internet. See the
  wheelmachine-secrets-and-internet skill.

Running time is charged by the second while a machine runs. The wheelmachine-clean-up skill says how to stop that.
