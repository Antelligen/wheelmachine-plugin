---
name: wheelmachine-work-in-a-sandbox
description: Change a person's dev machine through a sandbox, a live copy made in seconds, and move the changes in only when they are right. Use it whenever work would edit, install on or run against a machine that a person works in, or when the key or sign-in may reach sandboxes alone.
---

# Work in a sandbox

A person's dev machine holds their work. Do not change it directly: make a sandbox of it, work there, and move the changes
in when they are right. A sandbox is a live copy, made in a few seconds, with the machine's files and programs as they are
now. It is charged as a fork is.

1. `create_sandbox` with `machine` (its id or name). Say who works and what is done: `agent` and `doing` show beside the
   sandbox on the dashboard. It answers a sandbox, whose id is a machine's.
   - It has none of the machine's secrets. Leave `secrets` false unless the work cannot be done without them, and then say
     why to the person first. It keeps the machine's internet unless `network` says otherwise: close or list it when the
     work does not need the whole internet.
   - A machine with a GPU, or one that is a sandbox already, cannot be made into one; the machine needs `git` and
     `python3`.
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
   - `apply_sandbox` copies them into the machine it was made from and deletes the sandbox, unless `keep` is true. Commits
     made in the sandbox arrive as changed files, not as commits: commit them in the machine afterwards if the person
     wants that. `dry_run` true writes nothing and says what would be done (`state` `checked`): do it first when
     the machine may have changed meanwhile.
   - `delete_sandbox` deletes it, its files and its saves for good. Nothing of it reaches the machine.

## A conflict

When the machine changed the same file meanwhile, a file of a git repository is merged three ways, and any file that cannot
be merged is a conflict. With the default `on_conflict` `stop`, nothing at all is written: the answer has `state`
`conflicts`, and lists each file with its `path` and `why` (both changed the same lines, one side deleted it and the other
changed it, it is not text). The sandbox is still there. Do not choose for the person what loses work:

- Look at each file's two sides, in the machine and in the sandbox, and decide it. Settle files one by one in `choose`, by
  `path` as the answer lists it, with `machine` (the machine's stays), `sandbox` (the sandbox's is written over it) or
  `both` (a text file gets both sides between conflict markers; any other keeps the machine's, with the sandbox's beside
  it as `<name>.sandbox`). `on_conflict` settles all that `choose` leaves.
- Apply again. If a choice is not clear, ask the person.
- `both` leaves markers in the machine's file: tell the person, and do not call it done.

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
