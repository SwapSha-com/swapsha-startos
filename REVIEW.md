# Reviewing SwapSha

SwapSha is test software. Two people outside the project have reviewed it so far (see Reviews so far, below), each the code as it stood at the time. This page is for someone willing to look further: it says where the code that moves coins is, what each part has to guarantee, and what has and has not been tested. A review of one section is as welcome as a review of all of it.

Send findings in private: use the "Report a vulnerability" button on the Security tab of the repository concerned, or write to <finchly6819@swapsha.com>. Please do not open a public issue or pull request for anything that could lose coins: a diff shows where the hole is. Other findings are welcome as issues.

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
- `ProviderCoins.ts`: the rules for when a coin is proven to exist on one chain only (a coinbase after the fork, a signature with the bit in a place the spent output fixes, a conflicting spend on the other chain deep enough), and the check of the provider's own coins.
- `PrunedHistory.ts`, `BlockFilter.ts`: finding transactions on a pruned node without a transaction index, and the limits on what one check may read.
- `LockupChecks.ts`, `CoinCheck.ts`: running the checks outside the swap lock, one history walk at a time, and the check a user can ask for before paying.

What to check: that every rule that says "unique" is sound, that every failure to prove ends in a refusal, and that the limits cannot be used to make a check pass.

### 3. What the swap page verifies by itself

The page does not take the provider's word for the contract. Before it shows a payment address it rebuilds the lockup address from the swap tree, checks the amounts against the quote and the time limits against bounds of its own, and it reads both chains from the user's own nodes.

- `swapsha-web-app/src/utils/swapChecks.ts`, `src/utils/ownNodes.ts`, and `packages/boltz-swaps/src/utxo/`.
- `swapsha-backend/lib/client/`: the small service that answers the page from the install's own nodes.

### 4. The way out without the provider

A swap's rescue file plus the user's rescue key are enough to refund or claim with no provider. The offline rescue page is one HTML file that builds and signs the transaction and makes no network request.

- `swapsha-web-app/src/rescue/core.ts` (the transactions), `src/rescue/page.ts` (the form), `build-rescue.mjs` (the build check: one script, one style, a content policy that refuses every request, and a search for anything that could reach the network or leave the page). The search is of text, not a proof.
- `src/utils/rescueDerivation.ts`, `src/utils/swapRescueFileFormat.ts`.

What to check: the key derivation, that a claim cannot be built for the wrong contract, and whether the build check can be fooled.

### 5. Time limits and fees

- `swapsha-backend/lib/blake2b/ChainPace.ts` and the claim watching in `lib/swap/ClaimWatcher.ts`: the provider's claim has to confirm before the user's refund opens.
- The provider's own lockup lasts 18 blocks, and the provider locks only with at least 8 of them left. A user's claim has to confirm before that lockup expires; the page and the rescue page refuse to claim with too few blocks left.
- The user's leg is sized to outlast the provider's even when the BLAKE2b chain runs ten times faster or slower than usual (`blocksToOutlastSwing`), and no swap starts or locks while either chain's recent pace is outside its bounds (`chainPaceReason`). Right before locking, the provider checks again that the user's leg outlasts its own (`OpenLockups.ts`).
- Both limits are block heights. If the chain the provider locked on nearly stops, the user can take both sides (finding G, below): accepted, with a cap on what the provider has locked and not yet seen claimed.
- A quote stands for 20 minutes (`QuoteDeadline.ts`); a payment first seen later is not swapped and is refunded.

### 6. The price

`swapsha-backend/lib/blake2b/MarketRate.ts`, `TorHttp.ts`: the rate follows a market price asked for through Tor; without a fresh one, no new swaps are made.

## Reviews so far

**December 18, 2026.** A volunteer read the changes in all four repositories against their fork points and wrote offline proofs of concept, among them every kind of spend built with `swapsha-core` and checked with the Knots node's own script verification under both chains' rules. No critical finding. Confirmed: every BLAKE2b spend SwapSha signs carries `SIGHASH_UNIFIED` and is invalid under SHA-256 rules. Found: one high, four medium and ten low.

| Finding | What                                                                                                      | State                                                                                                                                                                                                            |
| ------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H1      | Time limits as fixed block counts: a swing of BLAKE2b hashrate could let a user refund and still claim    | Mitigated: swing-sized limits and a pace guard. What is left when a chain nearly stops is finding G, below. Open: a clock-time lock on the user's BLAKE2b leg, against that chain running fast                   |
| M4      | Claim windows as short as 2 or 3 blocks                                                                   | Fixed: larger minimums, refusals near the limit, and two confirmations of a BLAKE2b lockup both ways. The backend waits for two on the SHA-256 chain too since finding H, below; the page claims after one there |
| M2      | Swaps without an amount checked against the provider's own lockup                                         | Fixed: refused by the backend, and since the follow-up (N1) not created or claimed by the page                                                                                                                   |
| M1      | The provider's lockup alone sets the fee of the user's claim; the secret is given before the claim is out | Fixed: the page sets the fee from the user's own node (up to 2% out of the amount received, above that it waits) and holds a claim that needs no provider before it gives the secret                             |
| M3      | The "unified signature means unique" rule reads a byte pattern                                            | Fixed with finding E, below: a signature counts only where the spent output fixes its place. Someone who signs both versions of their own payment can still put it on both chains                                |
| L1      | Same address format and payment link on both chains                                                       | Fixed: the payment screen names the chain                                                                                                                                                                        |
| L2      | The rescue page rejects the file of a swap without an amount                                              | Moot: such swaps are refused                                                                                                                                                                                     |
| L6      | The coinbase rule assumed the two chains never share a coinbase                                           | Fixed where the other node can say a transaction is absent                                                                                                                                                       |
| L7      | The store of proofs had no limit and the public coin check could fill it                                  | Fixed: a limit, and public checks are kept in memory only                                                                                                                                                        |
| L8      | A finished check could be minutes old when used                                                           | Fixed: the other chain is asked again right before the lockup                                                                                                                                                    |
| L9      | Defaults fell back to the legacy signature rule                                                           | Fixed in the backend and its startup check. The Rust client and `boltzr-cli`, not used by this package, are open                                                                                                 |
| L10     | Own nodes optional on mainnet; checks skipped when a chain client is missing                              | Fixed: both are refused                                                                                                                                                                                          |
| L3      | The rescue page's build check and CSP                                                                     | Narrowed with finding F, below: a known limit                                                                                                                                                                    |
| L4      | The wallet's opt-in check after broadcast                                                                 | Accepted for the test period: moving it before the broadcast means rewriting how every lockup is sent                                                                                                            |
| L5      | A cooperative refund of an address paid twice                                                             | Fixed (3.13.0:52): signed in the order of the transaction's inputs                                                                                                                                               |

**December 19, 2026, follow-up on the first two rounds of fixes.** The same volunteer read the fixes (backend `39ab2b7f..53f7603e`, web app `7114217b..dbf95730`, package `58771a9c..7ea2a6bf`) and agreed with the states above, with one exception and three new points.

| Finding     | What                                                                                         | State                                                                                                                                                                                     |
| ----------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| N1 (medium) | M2 was fixed in the backend only: the page still created and claimed swaps without an amount | Fixed                                                                                                                                                                                     |
| N2          | The coinbase check of L6 passed on any error from the other chain                            | Fixed: only an answer counts. Where the other node has no transaction index and has pruned the block, accepted as it is: a stricter rule would lock the older mined coins of the provider |
| N3          | The pace guard reads block times that miners choose                                          | Partly: a newest block stamped more than 10 minutes ahead is refused. The rest is accepted while the limits are small; pace by the node's own receive times comes before they are raised  |
| N4          | The rescue form claimed with 3 blocks left, the swap page with 4                             | Fixed: 4 in both                                                                                                                                                                          |

Also open from the follow-up: the backend does not require different seed accounts for the two chains (this package sets them apart). Every refusal before the lockup is now explained in the page, with the refund.

**December 20, 2026, third report of the first reviewer.** He read the fixes since the follow-up (backend `53f7603e..5a5c0363`, web app `dbf95730..61084aa5`, package `7ea2a6bf..2561024`) and, for the first time, the price code and the StartOS package. Reading only. M1, N1, N3, N4 and the open part of M4 confirmed as fixed; nothing in the fixes above low. The three medium points are about the operator's own funds or service, not the users'.

| Finding     | What                                                                     | State                                                                                                                                                                                                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K1 (medium) | Enter Test Mode does not check for open mainnet swaps                    | Fixed (package 3.13.0:51): refused while a mainnet swap is not finished or a claim is not confirmed                                                                                                                                                                                                                                                       |
| K2 (medium) | Restoring an older backup                                                | Fixed with finding B, below                                                                                                                                                                                                                                                                                                                               |
| K3 (medium) | The page's address lookups can keep the operator's nodes busy            | Fixed (3.13.0:51): one scan at a time with a rest after it as long as the scan, at most 5 minutes; lookups nobody asks about any more are dropped; four other requests per node at a time. No limit per caller: over Tor all callers share one address, and a shared limit would hold back claims. Many lookups at once can still make other lookups wait |
| P1          | The height of a coinbase is worked out from a tip read earlier           | Fixed (3.13.0:51): the height is read from the coinbase itself                                                                                                                                                                                                                                                                                            |
| P2          | A node that is not caught up can answer "not there"                      | Fixed (3.13.0:51): "not there" counts only from a node that has that block, or whose chain ends below it                                                                                                                                                                                                                                                  |
| P3          | Block times can still be stamped backwards (a note)                      | Accepted with N3                                                                                                                                                                                                                                                                                                                                          |
| P4          | With no fee estimate from the user's node, the page only waits           | Fixed (3.13.0:51): the page claims at what the swap set aside, or at the node's lowest accepted rate if that is higher. The rate already took the last three blocks into account, so this was the case where the node could give neither                                                                                                                  |
| P5          | More confirmations for larger payments (a suggestion)                    | Accepted while the limits are small: two confirmations on both chains, looked at again before they are raised                                                                                                                                                                                                                                             |
| P6          | One price source, and no limit on how far one update moves the rate      | Limited (3.13.0:51): an update that moves the rate more than 5% is held back and new swaps wait until it has held for 150 seconds. Still one source, and the first price after a start is taken as it is                                                                                                                                                  |
| K4          | The build's images and tools are not pinned                              | Fixed (3.13.0:52): the base images, the Rust compiler among them, are pinned by digest, and the Rust build takes only the versions in its lock file. What apt installs is not pinned                                                                                                                                                                      |
| K5          | The release workflows give the signing key to a workflow that can change | Fixed (3.13.0:52): the workflows are removed. Pinning them is not enough, since they call further actions by branch name. Packages are built and signed on the operator's own machine                                                                                                                                                                     |
| K6          | A configuration file with passwords is readable by all in its volume     | Fixed (3.13.0:52): only its owner can read it                                                                                                                                                                                                                                                                                                             |
| K7          | The node's whole volume is mounted, read-only, to read one file          | Accepted: StartOS mounts folders of another package, not single files, and the file is at the top of the volume                                                                                                                                                                                                                                           |

**December 21, 2026, second reviewer: LionThunderFingers.** He read the backend, the web app and the package (backend `df0d7171`, web app `61084aa5`, package `2561024`) and tried what he found with real transactions on two local regtest chains that share a history. He reported in private and sent patches with tests. By his report the coins at risk are the provider's in every finding but F, which needs a compromised build or dependency; he knows of no way an honest user loses coins to an honest provider, and did not test for that in particular.

| Finding | What                                                                                                                              | State                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A       | A quote stood until the swap ran out: make a swap, watch the price, pay only if it moved your way                                 | Fixed: a quote stands for 20 minutes, and an update that moves the rate more than 5% is held back (P6)                                                                                                                                                                                                                                                                                                       |
| B       | Restoring an older backup forgets the swaps made after it and reuses their keys                                                   | Fixed, not yet run on a real restore: new swaps pause after every restore, key indexes move forward, and wallet sends the database does not know are listed. A lost swap is still recovered by hand                                                                                                                                                                                                          |
| C       | A withdrawal skipped the check of the provider's own coins, so a shared coin could be replayed on the other chain                 | Fixed: the check runs first, and a coin that cannot be proven refuses the send                                                                                                                                                                                                                                                                                                                               |
| D       | A withdrawal could be sent twice after a timeout                                                                                  | Fixed: a lost answer says the coins may have been sent, and to check first                                                                                                                                                                                                                                                                                                                                   |
| E       | The replay check took a made-up witness item for a signature (M3)                                                                 | Fixed: only where the spent output fixes the signature's place (P2WPKH, P2PKH, P2SH-P2WPKH, Taproot key path). Some honest payments from other scripts are refused                                                                                                                                                                                                                                           |
| F       | The rescue page's build check missed a page that leaves by a link (L3)                                                            | Narrowed: links and navigation are refused, but code written to get past a search of text still can. Open the rescue page on a computer that is offline                                                                                                                                                                                                                                                      |
| G       | If the chain the provider locked on nearly stops, the user can refund and still claim the provider's lockup (the open part of H1) | Accepted, not fixed. Unclaimed lockups in one direction may not pass the operator's largest swap, the time limits are checked again right before the lockup, and an alert names an unclaimed lockup on a chain that has stopped. Known limit: someone can fill that cap on purpose with a swap of the largest size that they never claim, which holds up that direction for about 3 hours. No coins are lost |
| H       | One confirmation of a payment on the SHA-256 chain was final                                                                      | Fixed: the provider waits for two on both chains                                                                                                                                                                                                                                                                                                                                                             |

For G, locks by clock time were considered and set aside: they are judged by the median time of the last eleven blocks, which hardly moves after a stall, so the user's claim would still come first. A reader who sees this differently is asked to say so.

From his notes: the README's wording on mainnet swaps is corrected, and the time limits are looked at again at lock time. The page looks at the address and the amount before it waits for confirmations (3.13.0:52). Its claim margin stays a count of blocks: what a claim needs is a few blocks to be taken into, and the longer margin he suggests would make the provider refuse many healthy swaps.

**December 24, 2026, his retest of 3.13.0:50.** He applied the patches to the public code, got the same commits, and ran his exploits again on his regtest chains. A, C, E and H are fixed, and so is the backend part of B: key indexes move forward, no key is used again, and the lost lockup is listed. F and G still work as described above, and the guards for G do what they say without refusing a healthy swap. He did not test D and the StartOS part of B, which need a StartOS server, or H's second check right before the lockup, because the wait for two confirmations stopped the attack first.

**December 27, 2026, he read 3.13.0:51.** P1 and P2 hold, and so do the price limit, the test mode refusal and the rest for the nodes. He found two more on the way a mining reward is judged:

| Finding   | What                                                                                                                                                                                                                                   | State                                                                                                                                                                                                                                                                                                                                                   |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1 (high) | A miner has a block's reward paid straight to the lockup address. It cannot be replayed, so the provider locked, but it cannot be spent until it matures, so the provider's claim failed and the user could refund and keep both sides | Fixed (3.13.0:52): a lockup that is itself a mining reward is refused on both chains, before the provider locks or pays. Since 3.13.0:53, a claim that the node refuses, or that cannot be made because the node is down, is tried again at every block and after a restart; if the user's refund wins, the swap is marked as failed and not as claimed |
| C2 (low)  | A provider coin from a mining reward, judged unique while the other chain was shorter, could stop being unique if that chain later mines the same reward transaction at that height                                                    | Known limit: whoever does it has to give up a whole block's reward                                                                                                                                                                                                                                                                                      |

He also found that a check of the provider's coins while a node was still catching up could lock them in the wallet until that node restarted. Since 3.13.0:53 nothing is judged or locked, and nothing is sent, until both nodes have caught up.

The retry of a refused claim and `CLAIM_LOST` are his patches. Added to them: the case where the claim cannot be made at all, giving a claim up only once another spend is three blocks deep, and knowing an earlier version of SwapSha's own claim, or a rescue, from the user's refund.

**December 28, 2026, he ran 3.13.0:53 on regtest.** C1, the retry and the start with a node behind work as described, and the earlier findings stay fixed. He found one mistake in what was added to his patches: a user whose refund pays something to the provider's wallet made the loss look like the provider's own claim, so the swap was booked as claimed and `CLAIM_LOST` was not said. No coins move by it. Fixed in 3.13.0:54: only the swap's own first claim, or a spend that needs SwapSha's key, counts as SwapSha's. Since then the version of a claim that is in the block is also the one on record.

Two of his notes stay as they are. SwapSha does not start while a node is down: it must read both chains before it handles any coins. And a payment that arrives while a node is still catching up is refused and not kept waiting: the price would be old by then, and the page offers the refund at once.

The fixes for B, E and F are his patches, read line by line before they were built and installed; those for A, C and D follow his. Thank you.

SwapSha is still meant to be used only against a provider you trust to run this code unchanged.

## What has been tested

- Unit and integration tests in each repository (`npm run test:unit` in the backend, `bun run test` in the web app, `npm run test:unit` in the core library).
- On regtest and testnet4: swaps in both directions, both refund paths, a crash test, and the replay checks against coins from before the fork.
- On mainnet, with small amounts, by the developer and, for swaps, by invited testers: swaps in both directions; refunds on both chains and claims on both chains without the provider; a payment refused by the replay check and refunded; a payment made provable and then accepted; a backup, uninstall and restore with a swap open; the pause when the price goes stale.

## What has not

- A second reading of the change in 3.13.0:54: it has only been through the automatic tests.
- A review of everything: none so far covered the Rust tests or behaviour under load.
- The steps after restoring an older backup, on a real server.
- The Lightning swap types, which stay off.
- A provider that acts against its users on purpose, beyond what the page's own checks cover.
- Many users at once.

The code was written by one person working with an AI model (Claude). That is the reason a second pair of eyes matters here.
