# makefun-x-reposts-02

This entry is a MakeFun "X reposts" submission: it declares a fixed, ordered set of eight X/Twitter post URLs attributed to the account @osbornrdx and ships a minimal runner that stages that list into the MakeFun output directory. The list lives in `POSTS.json` at the repository root as a single object with one key, `posts`, whose value is the array of eight canonical `https://x.com/.../status/...` links. The repository is intentionally tiny — there is no framework, no dependency tree, and no build step, so the declared content is the entire artifact and can be audited by reading two short files.

`main.ts` is the executable half. It is written against the Node 22 standard library only (`node:fs` and `node:path`), so `node main.ts` runs directly via Node's built-in TypeScript type stripping with nothing installed. At startup it resolves `MAKEFUN_BOT_DIR` (default `/bot`) and `MAKEFUN_OUTPUT_DIR` (default `/output`) from the environment, creates the output directory recursively if it does not yet exist, then copies `POSTS.json` from the bot directory into it verbatim and prints a one-line summary naming both paths and the byte count. If the source file is missing, not a regular file, or the output directory cannot be created, the process exits with a non-zero status and a single `error:` line explaining exactly which path is wrong and which variable to set — so a misconfigured run fails loudly instead of silently producing an empty output.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# copied POSTS.json: /home/ubuntu/x-reposts-02/POSTS.json -> /home/ubuntu/x-reposts-02/out/POSTS.json (436 bytes)
```

License: MIT (see `LICENSE`).
