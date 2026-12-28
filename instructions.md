# SwapSha

SwapSha is test software for non-custodial swaps between Bitcoin (BTC) and coins on the SHA-256 chain (Spamcoin, SPM). It has not been audited. On mainnet new swaps are turned down until you run Allow Mainnet Swaps (chain swaps only, small amounts); until then the service checks your nodes, serves its API and swap page and shows its dashboard, but makes no swaps.

## Before you start

- Bitcoin Knots (the BLAKE2b chain) and the Bitcoin Knots SHA256 Companion must be installed and running. Through StartOS tasks, SwapSha asks each node for its own RPC login and the settings it needs (the transaction index on Bitcoin Knots, wallets on the Companion, ZeroMQ on both). A node restarts when its settings change.
- Tor must be installed and running. SwapSha asks xbt.live for the market price through Tor only, so that site never sees your server's address. Without Tor there is no price, and new swaps wait.
- Lightning Fork is optional. To see it in Swaps Overview, make a read-only macaroon in Lightning Fork's dashboard and enter it with Connect Lightning Fork. This version asks only for a read-only macaroon, never one that can pay or move funds.

## Back it up

At install SwapSha creates `seed.dat`. Its wallets on both nodes and the keys of every swap come from it. A StartOS backup of SwapSha holds `seed.dat`, the database and the settings: make one after installing, and before you uninstall.

## Swap page

The Swap page interface is SwapSha's web page, served by this package with the API on the same address. Open it from one of the interface's LAN or Tor addresses. The page keeps each swap, and the rescue key it asks you to download, in the browser for the address you opened it on: finish a swap on the address you started it on, and keep the rescue key file. In test mode the page is off; it is built for mainnet.

The page also offers the **offline rescue page**, on its Rescue tab and where it has you save a swap's rescue file. It is one file: save it and keep it with your rescue key. If this install is ever gone, open the file in a browser, with the network switched off if you like. It is a form in six steps: your rescue key (never shown on screen), the swap's rescue file, what to do, the raw lockup transaction, where the coins go, and the signed transaction. It builds a refund of your payment, good from the swap's time limit on, or a claim of the coins the swap owes you. It sends nothing itself: you pass the transaction to a node or a block explorer of that chain.

While this install is there, the Rescue tab has the same form with this install's own nodes at hand: **Rescue with a swap's rescue file**. It finds the swap's lockup on your node, says whether the chain has reached the block the transaction needs, and sends it through your node. The provider is not asked, so it also works for a swap the provider no longer knows.

Paying with Spamcoin that came out of an exchange will likely be turned down: before SwapSha locks its coins it checks that the coin paid with cannot be spent again on the other chain, within a budget (200 transactions of history), and an exchange's coins usually go past it. The swap page says so before paying. A swap turned down this way is refunded on the page, or with the offline rescue page after its time limit.

## The rate

The rate between the two coins follows a market price (Data: [xbt.live](https://xbt.live/)). SwapSha asks twice a minute. If it gets no good answer for more than a minute it keeps the last price for up to five minutes; after that new swaps wait until a price arrives, and swaps already made carry on. The **Market rate** health check shows the rate, the market it came from, its age and how the requests are doing. A price on a young market can move fast: set the fee and the spread with that in mind.

## Actions

- **Swaps Overview**: whether new swaps are open, the terms, liquidity on each chain, the nodes, open swaps and alerts.
- **Set Fees**, **Set Limits**, **Pause Swaps**, **Resume Swaps**: the terms new swaps would get. The rate is not among them: it follows the market price.
- **Allow Mainnet Swaps**, **Stop Mainnet Swaps**: open or close new chain swaps on mainnet, with real coins, at most 10,000,000 SHA-256 sats each.
- **Deposit Addresses**: a new receive address in each of SwapSha's wallets, for adding liquidity. Send only coins that exist on their own chain alone; SwapSha checks every coin when it starts and again before every lockup and every withdrawal.
- **Connect Lightning Fork**, **Disconnect Lightning Fork**.
- **Export Rescue Data**: each open swap, SwapSha's lockup in it, and what Rescue Swap would do with it. Works in any state.
- **Rescue Swap**: only while SwapSha is stopped. Refunds SwapSha's own lockup of an open swap once its timeout block is reached, or claims the user's lockup when SwapSha already knows the swap's secret, signed with keys from `seed.dat`. SwapSha adopts the rescue when it starts again.
- **Check Restored Backup**: shown only after a restore, until it has run. See "The server or its disk is lost" below.
- **Recover Node Wallets**: for a SwapSha wallet on a node that was lost and made again empty from `seed.dat`. SwapSha restarts and finds the wallet's coins from the BLAKE2b fork block.
- **Enter Test Mode**, **Leave Test Mode**: for development, against testnet4 nodes on another computer on your network.

## Looking after it

SwapSha does not send messages. What it has to tell you is on its dashboard: look at the **health checks** once a day while swaps are open to others, and at **Swaps Overview** whenever a check is not green.

- **Alerts** lists what needs your eye: a swap turned down as replayable, a node that is behind or not answering, a claim of SwapSha's that has not confirmed, a wallet too low for the largest swap.
- **Market rate** and **Swaps** say whether new swaps are being made, and why not.
- **Own nodes** says whether the swap page can read both chains.
- **Rescue file** says how many swaps are open.

Before anything that restarts SwapSha (an update, a change of fees or limits, a restore): run **Pause Swaps**, wait until Swaps Overview shows no open swaps, then go ahead, and run **Resume Swaps** after. A swap that is paid while SwapSha restarts may be turned down; the user then takes the payment back with the refund.

Make a StartOS backup of SwapSha often, and always before an update. A backup knows only the swaps made before it, and a new one on the same drive replaces the one before: keep two, on two drives.

## When something goes wrong

In the cases below nothing has to be done in a hurry: a swap either completes, or each side takes its own coins back after its time limit. The limits are in Swaps Overview, per open swap: **Expires** is the user's, **SwapSha's own lockup expires** is yours and is the nearer one.

**A node is behind or not answering.** The swap page stops and waits, and SwapSha cannot see payments or claim on that chain. Get the node running and in sync again. SwapSha picks up where it was: it claims what it is owed, and takes back its own lockups whose limit has passed. Nothing is done by hand. If the node will be down for long, run Pause Swaps so no new swap starts.

**A swap is turned down as replayable (REPLAY_FLAGGED).** SwapSha did not lock its coins, because the coin the user paid with could be spent again on the other chain, or has too long a history to check. Nothing is lost on either side. The user takes the payment back with the refund on the swap page, and can use **Check my Spamcoin** there before trying again. The alert stays until the swap expires. There is nothing for you to do.

**A wallet runs low.** Swaps Overview shows, per wallet, whether it covers the largest swap. When SwapSha cannot pay its side of a swap it does not lock, and the user takes the payment back. To stop that from happening: lower the largest swap with Set Limits to what both wallets cover, or run Pause Swaps, then add coins through Deposit Addresses. Send only coins that exist on their own chain alone: SwapSha sets aside any coin of its own that it cannot prove.

**The price is not updating.** After five minutes without a good price, new swaps pause by themselves and the swap page shows a red bar; swaps already made carry on. They come back by themselves with the next good price. Check that Tor is running. The Market rate health check gives the last error.

**A claim of SwapSha's has not confirmed.** SwapSha raises its fee with every block and the alert says how many blocks are left before the user could refund. Nothing is done by hand; the logs show each raise. If the alert says the claim was lost, keep the logs and do not restart SwapSha before you have read them.

**SwapSha cannot run, and a swap is open.** Export Rescue Data lists each open swap and what can be done with it. With SwapSha stopped, **Rescue Swap** takes back SwapSha's own lockup once its limit has passed, or claims a user's lockup whose secret SwapSha already knows. SwapSha adopts the rescue when it starts again.

**The server or its disk is lost.** Restore your latest StartOS backup of SwapSha. StartOS only restores a service that is not installed, and it brings back the version that made the backup. Where SwapSha is still installed, uninstall it first; its Tor address comes back with the restore if your Tor package is 0.4.9.12:7 or newer and **Delete Unused Onion Addresses** is not run in Tor in between (older Tor packages delete the address with the service). It brings back `seed.dat`, the database and the settings, and SwapSha goes on with the swaps that were open when the backup was made (tested with a swap open across an uninstall and a restore). Swaps made after that backup are not in it, and SwapSha does not know them: it will not refund its own lockups for them, and where the user has already claimed SwapSha's lockup it will not claim the user's lockup, so that user can claim and then take their own payment back. SwapSha therefore pauses new swaps after every restore: Swaps shows a failure until you run **Check Restored Backup**, which shows what SwapSha's own check did when it started after the restore: it moved the key indexes forward (so new swaps do not reuse the keys of the lost ones) and listed the wallet sends the database does not know, which are the lockups of the lost swaps. Withdrawals are listed apart: the database never records them, so old ones show too. If SwapSha does not come up after a restore, read its log: it does not start while it cannot make that list. Look at each of them, then run **Resume Swaps**; Resume Swaps refuses until the check has run. If a wallet on a node came back empty, run Recover Node Wallets.

**A user says a swap is stuck.** Find the swap in Swaps Overview by its ID; the status says where it stands. On the user's side everything needed is on the swap page: the swap's own page while the browser still knows it, the Rescue tab with the rescue key otherwise, and the offline rescue page if this install cannot be reached. A user who claims has to do it before **SwapSha's own lockup expires**; after that the way out is the refund, once **Expires** has passed.

## If SwapSha does not start

If the log says a wallet "does not match seed.dat", a wallet named `swapsha` on that node was made from a different seed, for example by an earlier install removed without a backup. SwapSha will not use a wallet it cannot recover from its own seed. Restore the backup that holds the earlier `seed.dat`, or unload and rename that wallet on the node.

## More

- SwapSha: <https://swapsha.com>
- x86_64 only.
