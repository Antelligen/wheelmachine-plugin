---
name: wheelmachine-long-jobs
description: Run work that may take more than 10 minutes in a Wheelmachine machine and follow it from its log. Use it for builds, training, large installs or tests that may run past 10 minutes, or to read a running job's output or stop it.
---

# Long jobs

`run_command` may run 10 minutes. For anything that may run longer, use `start_job`: it has no time limit, goes on when the
call ends, and answers at once with the job.

- `start_job` with `machine` and `command` (a program and its arguments, run without a shell) or `shell` (a line for
  `sh -lc`) - one of the two. `cwd` is where it starts (an absolute path; the work folder when left out) and `env` gives
  it variables. Its stdout and stderr, together, go to its log in the machine.
- In a person's dev machine, start it in a sandbox (the wheelmachine-work-in-a-sandbox skill): give the sandbox's id.
- Keep the job's id (`job_...`).

## Follow it

`get_job` with `machine` and `job` says how it stands, and gives its log as text from `offset` in bytes:

- `running`; `exited`, with its `exit_code` (non-zero is the job's own answer); `stopped`; or `lost`, when its machine
  stopped under it.
- Read on from the `next_offset` it answers, so that you read each part once; a negative `offset` counts from the log's
  end, which is the way to see the last lines of a big log. `max_bytes` is the most given back, 64 KiB by default.
- Without `job`, it lists the machine's jobs, newest first: use it to find one again after a call timed out, before you
  start another.

Look every so often rather than at once and again: do other work, or wait, between looks.

## End it

`stop_job` asks the job and everything it started to end, and makes them after 5 seconds. A job that has ended is
answered as it is. A running job keeps the machine from pausing by itself and is charged by the second: stop it when it is
no longer wanted, and pause, stop or delete the machine when done (the wheelmachine-clean-up skill).
