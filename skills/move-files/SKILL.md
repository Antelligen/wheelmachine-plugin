---
name: wheelmachine-move-files
description: Move binary or large files, and whole folders, into and out of a Wheelmachine machine with one-use links, and text files with write_file and read_file. Use it to put a dataset, a build or an archive in a machine, or to get a result out.
---

# Move files

File paths begin `home/` (the machine's home) or `work/` (where commands start).

- **Text:** `write_file` and `read_file` (the wheelmachine-run-commands skill). A message is at most 8 MiB, and the bytes
  go through your words and your model.
- **Binary or large files, and whole folders:** `upload_link` and `download_link`. The bytes never go through your words:
  they go straight between the computer you run the command on and the machine.

## Put a file in

`upload_link` with `machine` and `path` answers a link and a command. It puts one file at `path`, replacing one there, once,
with no key, before `expires_in_s` runs out (60 to 3600 seconds, 900 by default). At most 5 GiB, and its length must be
known as it starts. Run the command **where the file is**, with its name in place of `FILE`.

With `archive` (`tar` or `tar.gz`), `path` is a folder, and the link unpacks a tar or tar.gz archive into it: make the
archive where the folder is (`tar czf f.tgz folder`), and run the command there.

## Get a file out

`download_link` with `machine` and `path` answers a link that downloads the file once, with no key, before it runs out.
With `archive`, `path` is a folder (`home` or `work` itself too), downloaded as one archive. Run its command **on the
computer the file is for**.

## Take care

- Where the file is decides where to run the command: to send a file from one machine to another, run the download's
  command in the second machine, or the upload's in the first - with `run_command`.
- A link works once and runs out: ask for it when you are about to use it, and do not keep it or show it past the person who
  needs it. It lets anyone who has it do that one thing.
- A machine in a closed network may not reach the link; see the wheelmachine-secrets-and-internet skill.
- In a person's dev machine, put files into a sandbox, not the machine (the wheelmachine-work-in-a-sandbox skill).
