# Updating

Upstream is [SwapSha-com/swapsha-backend](https://github.com/SwapSha-com/swapsha-backend), a fork of the Boltz backend, pinned here as the `swapsha-backend` submodule on branch `swapsha/main`.

## Bump the backend

1. Move the pin: `git -C swapsha-backend pull`, or check out the commit to pin. Then `git -C swapsha-backend submodule update --init hold`: the backend's own `hold` submodule supplies `hold/protos`, which both the TypeScript and the Rust builds compile. The backend's other submodule, `regtest`, is not needed.
2. Set the version in `startos/versions/current.ts`. If `version` in `swapsha-backend/package.json` changed, use it with revision `:0`. Otherwise raise the revision, for example `3.13.0:0` to `3.13.0:1`: the fork keeps the Boltz version through its own changes, so most bumps only raise the revision.
3. Build with `make x86`, install, and check that the service starts.

## PostgreSQL

`postgres:17-bookworm` in `startos/manifest/index.ts`: the major version the backend's tests ran against. Moving to another major version needs a dump and a restore of the database, so never change the major version in place.

## Node

The Node version in `Dockerfile` (`NODE_IMAGE`) follows `swapsha-backend/docker/build.py`.

## The pinned images

The base images are pinned by digest (third review, K4): Node and Rust in `Dockerfile`, PostgreSQL and nginx in `startos/manifest/index.ts`. They do not get security fixes by themselves, so look for newer ones before a release. `docker buildx imagetools inspect node:24-bookworm-slim` prints the digest a name points to now (the first `Digest:` line); put it behind the `@`. Read the release notes of a new Rust, PostgreSQL or nginx version first, and build and test after each change.

## The vendored swapsha-core release

`swapsha-backend/package-lock.json` takes `boltz-core` (SwapSha's fork, swapsha-core) from a GitHub release file. The same file is kept in `vendor/`, and the Dockerfile puts it into npm's cache before `npm ci`, which then finds it by the lock file's checksum and does not download it. When the backend moves to another swapsha-core release, put that release's `.tgz` into `vendor/` (its sha512 must match `integrity` in the lock file), remove the old one, and change the file name in the Dockerfile.

## The two builds

`make` builds the package everyone gets. `make operator` builds the operator's own package (README, Two Builds), which can set the rate by hand; it has the same id and version, so it installs over the other and keeps its data.

- The operator's server gets the operator build, by sideload, every time. Installing the other build there takes the two operator actions away; a stored operator rate is then ignored.
- Before any release step, run `make check-public S9PK=<file>` on the file to be released. It reads the title out of the package and refuses the operator build. Only a file that passes goes to a GitHub release or a registry.
- `startos/buildKind.ts` and `startos/actions/operatorBuild.ts` are written by `scripts/build-kind.sh` on every build and are not committed. To run `npx tsc` by hand in a fresh clone, run `sh scripts/build-kind.sh 0` first.

## The market rate's source

`startos/utils.ts` holds Tor's package id, host id and port as Start9Labs/tor-startos publishes them (branch `next`, `startos/utils`), and the market rate's numbers. xbt.live's terms (xbt.live/legal/, xbt.live/developers/) ask for the credit "Data: xbt.live" and limit how often an app may ask: check both pages before changing `intervalSeconds`.
