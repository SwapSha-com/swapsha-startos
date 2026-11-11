# SwapSha

SwapSha is test software for non-custodial swaps between Bitcoin (BTC) and coins on the SHA-256 chain (Spamcoin). It has not been audited. On mainnet every new swap is turned down: the service checks your nodes, serves its API and shows its dashboard, but makes no swaps.

## Before you start

- Bitcoin Knots (the BLAKE2b chain) and the Bitcoin Knots SHA256 Companion must be installed and running. Through StartOS tasks, SwapSha asks each node for its own RPC login and the settings it needs (the transaction index on Bitcoin Knots, wallets on the Companion, ZeroMQ on both). A node restarts when its settings change.
- Lightning Fork is optional. To see it in Swaps Overview, make a read-only macaroon in Lightning Fork's dashboard and enter it with Connect Lightning Fork. This version asks only for a read-only macaroon, never one that can pay or move funds.

## Back it up

At install SwapSha creates `seed.dat`. Its wallets on both nodes and the keys of every swap come from it. A StartOS backup of SwapSha holds `seed.dat`, the database and the settings: make one after installing, and before you uninstall.

## Actions

- **Swaps Overview**: whether new swaps are open, the terms, liquidity on each chain, the nodes, open swaps and alerts.
- **Set Rate and Fees**, **Set Limits**, **Pause Swaps**, **Resume Swaps**: the terms new swaps would get.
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
