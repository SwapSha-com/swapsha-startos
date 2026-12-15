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
- **Deposit Addresses**: a new receive address in each of SwapSha's wallets, for adding liquidity. Send only coins that exist on their own chain alone; SwapSha checks every coin at its next start.
- **Connect Lightning Fork**, **Disconnect Lightning Fork**.
- **Export Rescue Data**: each open swap, SwapSha's lockup in it, and what Rescue Swap would do with it. Works in any state.
- **Rescue Swap**: only while SwapSha is stopped. Refunds SwapSha's own lockup of an open swap once its timeout block is reached, or claims the user's lockup when SwapSha already knows the swap's secret, signed with keys from `seed.dat`. SwapSha adopts the rescue when it starts again.
- **Recover Node Wallets**: for a SwapSha wallet on a node that was lost and made again empty from `seed.dat`. SwapSha restarts and finds the wallet's coins from the BLAKE2b fork block.
- **Enter Test Mode**, **Leave Test Mode**: for development, against testnet4 nodes on another computer on your network.

## If SwapSha does not start

If the log says a wallet "does not match seed.dat", a wallet named `swapsha` on that node was made from a different seed, for example by an earlier install removed without a backup. SwapSha will not use a wallet it cannot recover from its own seed. Restore the backup that holds the earlier `seed.dat`, or unload and rename that wallet on the node.

## More

- SwapSha: <https://swapsha.com>
- x86_64 only.
