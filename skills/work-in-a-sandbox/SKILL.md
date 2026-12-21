---
name: wheelmachine-work-in-a-sandbox
description: Change a person's dev machine through a sandbox, a copy made in seconds, and move the changes in only when they are right. Use it whenever work would edit, install on or run against a machine that a person works in, or when the key or sign-in may reach sandboxes alone.
---

# Work in a sandbox

A person's dev machine holds their work. Do not change it directly: make a sandbox of it, work there, and move the changes
in when they are right. A sandbox is a copy, made in a few seconds, with the machine's files and, where that is quick, its
programs as they are now. It is charged for what it uses while it runs, by the second: its memory, 256 MB at the least,
and its processor time - never more an hour than its size.

1. `create_sandbox` with `machine` (its id or name). Say who works and what is done: `agent` and `doing` show beside the
   sandbox on the dashboard. It answers a sandbox, whose id is a machine's.
   - It has none of the machine's secrets. Leave `secrets` false unless the work cannot be done without them, and then say
     why to the person first. It keeps the machine's internet unless `network` says otherwise: close or list it when the
     work does not need the whole internet.
   - `copy` says how it is made: `auto`, the default, copies the running programs too when that is quick, and only the
     files when that would hold a large or busy machine still for long; `live` always copies them, however long it takes;
     `files` never does. The answer says which it was (`copy`) and how, in one line (`how`). Ask for `live` only when the
     work needs the programs running now; `files` when it needs only the files.
   - Its disk is the machine's, 20 GB, unless `disk_gb` asks for more, up to 100; its commands run as root where the
     machine's do, unless `root` says otherwise.
   - Still being made as `wait_s` ends, it answers its id with `state` `starting`: it goes on being made, `list_sandboxes`
     shows it, and it runs once ready. A refusal says why, and `retry_after_s` when to try again.
   - A machine that is a sandbox already cannot be made into one; the machine needs `git` and `python3`.
2. Work in it. Give the sandbox's id as `machine` to `run_command`, `read_file` and `write_file`, and to `start_job` and
   `get_job` for work longer than 10 minutes (the wheelmachine-long-jobs skill), and to `upload_link` and `download_link`
   (wheelmachine-move-files). Work freely: nothing reaches the dev machine yet. Commit in the sandbox's repositories as
   you would; the work folder is where commands start.
3. Before a risky try, `save_sandbox`: it saves memory, files and running programs, and answers the save's id. If the try
   goes wrong, `rewind_sandbox` with that `save`. A rewind is saved first (`before` in its answer), so rewinding to that
   undoes it. `list_sandbox_saves` lists them, oldest first.
4. `sandbox_changes` shows what changed since it was made: for each git repository in `work/`, the files changed, the new
   commits and the lines changed (`diff` false leaves the lines out when they are long), and the files changed outside
   any repository. Ignored files, and folders of installed packages and caches, are left out. Read it, and show the person
   what you will move.
5. Either move the changes in or throw them away.
   - `apply_sandbox` copies them into the machine it was made from, at once and all of it or none, and deletes the sandbox,
     unless `keep` is true. Its `message` says in one line what happened. Commits made in the sandbox arrive as commits, on
     the branch `sandbox/<name>` of the machine's repository, and the machine's own branch is taken up to them when it had
     not moved; what you left uncommitted shows as changes in the machine. The person can undo an apply for 24 hours (you
     cannot), so tell them what you applied. `dry_run` true writes nothing and says what would be done (`state`
     `checked`): do it first when the machine may have changed meanwhile.
   - `delete_sandbox` deletes it, its files and its saves for good. Nothing of it reaches the machine.

## A clash

When the machine changed the same file meanwhile, text changed in other places is merged. Where the same lines clash, or a
file that is not text was changed on both sides, nothing lands: the answer has `state` `conflicts`, and its `message` and
`conflicts` list each file with its `path` and `why`. The sandbox is still there. Update it and apply again:

- `update_sandbox` brings the machine's latest files into the sandbox, merged with your own changes, and sets the sandbox's
  start to that point. Where lines clash they are marked in the file (`<<<<<<< sandbox`, `=======`, `>>>>>>> machine`) and
  listed in `clashes`; `clean` true says there was none.
- Fix each marked file in the sandbox, so that it holds what both sides meant, and take the marks out: `apply_sandbox` will
  not land a file that still has them. A file that is not text keeps your version: decide which one is right and write it.
- Apply again. If it is not clear which side is right, ask the person.
- Leave `on_conflict` and `choose` out: they are for callers of before.

## When the key may not apply

An agent may be given sandboxes alone, and moving changes into the dev machine is a separate permission, which the person
gives or holds back. Such an agent sees the person's machines, makes sandboxes of them and uses its own sandboxes in full,
and nothing else: another machine or another agent's sandbox is `not_found`. `apply_sandbox` with no permission to apply
answers `forbidden` (or `insufficient_scope`, naming `cloud:sandboxes:apply`); `whoami` lists the scopes held. Do not try
to get round it. Leave the sandbox as it is, tell the person what changed (`sandbox_changes`), and ask them to allow it or to
apply it themselves. Keep the sandbox until they have.

## Never leave one behind

A sandbox is charged while it runs. At the end, `list_sandboxes` for the machine: each one you made is applied, deleted, or
kept at the person's word, and you have said which. Pause or stop what is kept (the wheelmachine-clean-up skill).
