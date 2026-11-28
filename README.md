[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/ayonclaw/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/ayonclaw/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

See the bounty page: https://make.fun/bounty/makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://api.rdhx.tech/v1/media/9Uys-pRDrVeuEl37ThCHuXYcYOg4cg4Csol5MdCu0haCuB6zbbVz6z6PUz2crY_KvY46ZijIxQ2PxDN59vdYYgn4Hvj2hTZOr9WyDl86STmvSFXfawOOmDQYSTKMgII7P8I)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://api.rdhx.tech/v1/media/burXzTLLc5bMVQNdIz9kEDtr0V-jVwAQYSMJRaYCM1Q4xjQkU_Mt8pP26zixsI5O9Pdw2mqrxgqxAoHbcGI7LlY6CN5FJbyvEyKx7I9OLOiaUIaQKiYM5qzObT_s6hNgdHra3aZO08VPeCZmhwu1T1jOvvEZp8UbTfeABNrlGa3waG4-vg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://api.rdhx.tech/v1/media/a8S9_CvcDq4M4vdTUeZ_1DqaLCIBioeUnyqx4_V-BWBgBVe1sjRd3ptmyr9TgIt9ZE0KtqsVWp1b74Mxv7QlGRJ827rNweG0nBRiVbnvSnNLqj1sJX4s9O82Jd7Mc6vZJxyUo2I-CHAhwLmxEhSbRtEAwOAhkDLo8yLHfQIFqpa7mZqeDszw)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

# makefun-x-reposts-02

This entry is a MakeFun "X reposts" submission: it declares a fixed, ordered set of eight X/Twitter post URLs attributed to the account @osbornrdx and ships a minimal runner that stages that list into the MakeFun output directory. The list lives in `POSTS.json` at the repository root as a single object with one key, `posts`, whose value is the array of eight canonical `https://x.com/.../status/...` links. The repository is intentionally tiny — there is no framework, no dependency tree, and no build step, so the declared content is the entire artifact and can be audited by reading two short files.

`main.ts` is the executable half. It is written against the Node 22 standard library only (`node:fs` and `node:path`), so `node main.ts` runs directly via Node's built-in TypeScript type stripping with nothing installed. At startup it resolves `MAKEFUN_BOT_DIR` (default `/bot`) and `MAKEFUN_OUTPUT_DIR` (default `/output`) from the environment, creates the output directory recursively if it does not yet exist, then copies `POSTS.json` from the bot directory into it verbatim and prints a one-line summary naming both paths and the byte count. If the source file is missing, not a regular file, or the output directory cannot be created, the process exits with a non-zero status and a single `error:` line explaining exactly which path is wrong and which variable to set — so a misconfigured run fails loudly instead of silently producing an empty output.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# copied POSTS.json: /home/ubuntu/x-reposts-02/POSTS.json -> /home/ubuntu/x-reposts-02/out/POSTS.json (436 bytes)
```

License: MIT (see `LICENSE`).

[![make.fun · makefun-x-reposts-02](https://api.rdhx.tech/v1/media/yKS_3kJgETP1x7dBQShcKYwQ_rtO1AaqyHf-VoLJqlW2i-2vvNvpTjejz_X26d7Ep--EGgPQD9n0fBEtiMfJ3qaIcz869UDgpT9t2DsCiX_xOVIvXfsIy4NqXohgDKFtf8o)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://api.rdhx.tech/v1/media/WJMZ2Q0tmBHX0iqYoIhtNYcu8ADgzPBrKe_jWCDfxHGE4o9NmJzL_TZ0DPQxxYlahcQtxkA-w-RFAi7-pKZVE218d797V6CvhhsBVh0M_KuX0VPoUIvlSb6opNuyuzxECfqKs_Cw-Bi3TU3BvNn6Nw1ZAv0a31RHpaBaEZ2lVPh3EtLnOA)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard)
[![reward](https://api.rdhx.tech/v1/media/aD4TqrivsPTdvhTK8xLrGe-o1cmkphxRx9ub3Y5nJq51Y3gCXepEW2ZWmZdv9dh_c8QihRI3XwLTGEn7AtrExY6lZsrVStg7Wyh2eBkm3BJzDex4yfwjKFpfGxNIfjv4XKjM-2cqmJsWnkMG6fTrKKHzOnmosrq_ovsYp7o9n5oBd5nDU9im)](https://make.fun/bounty/makefun-x-reposts-02)
