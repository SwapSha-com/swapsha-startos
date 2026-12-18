# Reviewing SwapSha

SwapSha is test software. Nobody outside the project has reviewed it yet. This page is for someone willing to: it says where the code that moves coins is, what each part has to guarantee, and what has and has not been tested. A review of one section is as welcome as a review of all of it.

Send findings to <finchly6819@swapsha.com>, or open an issue on the repository concerned. For anything that could lose coins, write by e-mail first.

## What SwapSha is

A swap between Bitcoin (BLAKE2b) and Spamcoin (the SHA-256 chain), without a custodian: each side locks coins in a contract on its own chain, and either the swap completes or each side takes its own coins back after a time limit. It is a fork of Boltz (backend, web app and core library), changed for a pair of chains that share their history up to a fork.

Only chain swaps are on. The Lightning swap types of Boltz are in the code and turned off.

## The four repositories

| Repository        | What it is                                                        | Forked from                            |
| ----------------- | ----------------------------------------------------------------- | -------------------------------------- |
| `swapsha-core`    | contract scripts and signing                                      | boltz-core v5.0.0                      |
| `swapsha-backend` | the provider's engine (TypeScript, and the Rust sidecar `boltzr`) | boltz-backend, master of July 27, 2026 |
| `swapsha-web-app` | the swap page and the offline rescue page                         | boltz-web-app v2.2.1                   |
| `swapsha-startos` | the StartOS package                                               | new                                    |

The work is on the branch `swapsha/main` (`main` in `swapsha-startos`). `git diff` against the fork point shows exactly what SwapSha changed.

## Where to look, in order of what is at stake

### 1. Signing for the BLAKE2b chain

That chain protects against replay per signature: a signature made with `SIGHASH_UNIFIED` (`0x20`, so `0x21` for ALL) is not valid on the SHA-256 chain. Every signature SwapSha makes on the BLAKE2b chain must use it.

- `swapsha-core`: `lib/blake2b/UnifiedSighash.ts`, `lib/swap/Claim.ts`, `lib/swap/Refund.ts`, `lib/swap/Cooperative.ts`, and the 164-byte block header in `lib/blake2b/BlockHeader.ts`.
- `swapsha-backend`: `lib/blake2b/SighashMode.ts`, and in `boltzr` the refund bumper and swap manager.
- Tests: `test/unit/blake2b/` and `test/integration/blake2b/ReplayProtection.spec.ts` in `swapsha-core`.

What to check: that no path signs a BLAKE2b spend without the bit, and that the message signed commits to what the chain's rules say it must.

### 2. The replay checks

A transaction that spends coins from before the fork, signed the old way, is valid on both chains. SwapSha must not treat such a payment as made on one chain, and must not hold such coins itself.

- `swapsha-backend/lib/blake2b/ReplayGuard.ts`: the check of a user's payment before the provider locks.
- `ProviderCoins.ts`: the rules for when a coin is proven to exist on one chain only (a coinbase after the fork, a signature with the bit, a conflicting spend on the other chain deep enough), and the check of the provider's own coins.
- `PrunedHistory.ts`, `BlockFilter.ts`: finding transactions on a pruned node without a transaction index, and the limits on what one check may read.
- `LockupChecks.ts`, `CoinCheck.ts`: running the checks outside the swap lock, one history walk at a time, and the check a user can ask for before paying.

What to check: that every rule that says "unique" is sound, that every failure to prove ends in a refusal, and that the limits cannot be used to make a check pass.

### 3. What the swap page verifies by itself

The page does not take the provider's word for the contract. Before it shows a payment address it rebuilds the lockup address from the swap tree, checks the amounts against the quote and the time limits against bounds of its own, and it reads both chains from the user's own nodes.

- `swapsha-web-app/src/utils/swapChecks.ts`, `src/utils/ownNodes.ts`, and `packages/boltz-swaps/src/utxo/`.
- `swapsha-backend/lib/client/`: the small service that answers the page from the install's own nodes.

### 4. The way out without the provider

A swap's rescue file plus the user's rescue key are enough to refund or claim with no provider. The offline rescue page is one HTML file that builds and signs the transaction and makes no network request.

- `swapsha-web-app/src/rescue/core.ts` (the transactions), `src/rescue/page.ts` (the form), `build-rescue.mjs` (the build check: one script, one style, a content policy that refuses every request, and a search for anything that could reach the network).
- `src/utils/rescueDerivation.ts`, `src/utils/swapRescueFileFormat.ts`.

What to check: the key derivation, that a claim cannot be built for the wrong contract, and whether the build check can be fooled.

### 5. Time limits and fees

- `swapsha-backend/lib/blake2b/ChainPace.ts` and the claim watching in `lib/swap/ClaimWatcher.ts`: the provider's claim has to confirm before the user's refund opens.
- A known tight spot: on a Spamcoin to Bitcoin swap the provider's own lockup expires about ten blocks after it is made. A user's claim has to confirm before that.

### 6. The price

`swapsha-backend/lib/blake2b/MarketRate.ts`, `TorHttp.ts`: the rate follows a market price asked for through Tor; without a fresh one, no new swaps are made.

## What has been tested

- Unit and integration tests in each repository (`npm run test:unit` in the backend, `bun run test` in the web app, `npm run test:unit` in the core library).
- On regtest and testnet4: swaps in both directions, both refund paths, a crash test, and the replay checks against coins from before the fork.
- On mainnet, by the developer with small amounts: swaps in both directions; refunds on both chains and claims on both chains without the provider; a payment refused by the replay check and refunded; a payment made provable and then accepted; a backup, uninstall and restore with a swap open; the pause when the price goes stale.

## What has not

- No review by anyone who did not write it.
- The Lightning swap types, which stay off.
- A provider that acts against its users on purpose, beyond what the page's own checks cover.
- Many users at once.

The code was written by one person working with an AI model (Claude). That is the reason a second pair of eyes matters here.
