import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:4',
  releaseNotes: {
    en_US:
      "New Deposit Addresses action: a fresh receive address in each of SwapSha's wallets for adding liquidity. Mainnet swaps can be switched on with Allow Mainnet Swaps (D57): chain swaps only, at most 200,000 SHA-256 sats each. Timeouts use the measured block pace of both mainnet chains. Test software: not audited.",
    es_ES:
      'Nueva acción Direcciones de depósito: una dirección de recepción nueva en cada monedero de SwapSha para añadir liquidez. Los swaps en mainnet se pueden activar con Permitir swaps en mainnet (D57): solo swaps en cadena, de como máximo 200.000 sats SHA-256 cada uno. Los plazos usan el ritmo de bloques medido en las dos cadenas de mainnet. Software de prueba: no ha sido auditado.',
    de_DE:
      'Neue Aktion Einzahlungsadressen: eine frische Empfangsadresse in jeder Wallet von SwapSha, um Liquidität hinzuzufügen. Mainnet-Swaps lassen sich mit Mainnet-Swaps erlauben einschalten (D57): nur Chain-Swaps, höchstens 200.000 SHA-256-Sats pro Swap. Die Timeouts nutzen das gemessene Blocktempo beider Mainnet-Chains. Testsoftware: nicht geprüft.',
    pl_PL:
      'Nowa akcja Adresy do wpłat: nowy adres odbiorczy w każdym portfelu SwapSha do dodania płynności. Swapy na mainnecie można włączyć akcją Zezwól na swapy na mainnecie (D57): tylko swapy łańcuchowe, najwyżej 200 000 satów SHA-256 każdy. Limity czasu korzystają ze zmierzonego tempa bloków obu łańcuchów mainnetu. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      'Nouvelle action Adresses de dépôt : une nouvelle adresse de réception dans chaque portefeuille de SwapSha pour ajouter de la liquidité. Les swaps sur le mainnet peuvent être activés avec Autoriser les swaps sur le mainnet (D57) : swaps on-chain uniquement, au plus 200 000 sats SHA-256 chacun. Les délais utilisent le rythme de blocs mesuré sur les deux chaînes du mainnet. Logiciel de test : non audité.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
