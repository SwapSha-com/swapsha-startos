import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:18',
  releaseNotes: {
    en_US:
      "New action Withdraw: sends coins out of one of SwapSha's two wallets to an address of yours, the counterpart of Deposit Addresses. Also in this version: the largest mainnet swap the operator can set with Set Limits is 10,000,000 SHA-256 sats (D57, amended Dec 12). Test software: not audited.",
    es_ES:
      'Nueva acción Retirar: envía monedas desde uno de los dos monederos de SwapSha a una dirección tuya, la contraparte de Deposit Addresses. También en esta versión: el swap más grande en mainnet que el operador puede fijar con Set Limits es de 10.000.000 de sats SHA-256 (D57, modificado el 12 de diciembre). Software de prueba: no ha sido auditado.',
    de_DE:
      'Neue Aktion Auszahlen: sendet Coins aus einer der beiden Wallets von SwapSha an eine deiner Adressen, das Gegenstück zu Deposit Addresses. Ebenfalls in dieser Version: Der größte Mainnet-Swap, den der Betreiber mit Set Limits festlegen kann, beträgt 10.000.000 SHA-256-Sats (D57, geändert am 12. Dezember). Testsoftware: nicht geprüft.',
    pl_PL:
      'Nowa akcja Wypłać: wysyła monety z jednego z dwóch portfeli SwapSha na twój adres, odpowiednik Deposit Addresses. Także w tej wersji: największy swap w sieci głównej, jaki operator może ustawić w Set Limits, to 10 000 000 satów SHA-256 (D57, zmienione 12 grudnia). Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Nouvelle action Retirer : envoie des pièces depuis l'un des deux portefeuilles de SwapSha vers une adresse à vous, le pendant de Deposit Addresses. Aussi dans cette version : le plus grand swap sur le réseau principal que l'opérateur peut fixer avec Set Limits est de 10 000 000 de sats SHA-256 (D57, modifié le 12 décembre). Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
