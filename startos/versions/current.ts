import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:1',
  releaseNotes: {
    en_US:
      'First release on the Finchly6819 registry. Test software: not audited, and swaps on mainnet are switched off. Includes the swap backend against your two Knots nodes, the API over LAN and Tor, operator actions and the Swaps Overview, Lightning Fork with a read-only macaroon, rescue and wallet recovery actions, and a test mode for testnet4.',
    es_ES:
      'Primera versión en el registro de Finchly6819. Software de prueba: no ha sido auditado y los intercambios en mainnet están desactivados. Incluye el backend de intercambios con sus dos nodos Knots, la API por LAN y Tor, las acciones del operador y el resumen de intercambios, Lightning Fork con un macaroon de solo lectura, acciones de rescate y de recuperación de monederos, y un modo de prueba para testnet4.',
    de_DE:
      'Erste Version in der Finchly6819-Registry. Testsoftware: nicht geprüft, und Swaps im Mainnet sind abgeschaltet. Enthält das Swap-Backend mit Ihren beiden Knots-Nodes, die API über LAN und Tor, Betreiberaktionen und die Swap-Übersicht, Lightning Fork mit einem Nur-Lese-Macaroon, Aktionen für Rettung und Wallet-Wiederherstellung sowie einen Testmodus für testnet4.',
    pl_PL:
      'Pierwsze wydanie w rejestrze Finchly6819. Oprogramowanie testowe: nie przeszło audytu, a wymiany w sieci głównej są wyłączone. Zawiera backend wymian z Twoimi dwoma węzłami Knots, API przez LAN i Tor, akcje operatora i przegląd wymian, Lightning Fork z macaroonem tylko do odczytu, akcje ratunkowe i odzyskiwania portfeli oraz tryb testowy dla testnet4.',
    fr_FR:
      "Première version sur le registre Finchly6819. Logiciel de test : non audité, et les échanges sur le mainnet sont désactivés. Comprend le backend d'échange avec vos deux nœuds Knots, l'API en LAN et via Tor, les actions de l'opérateur et l'aperçu des échanges, Lightning Fork avec un macaroon en lecture seule, des actions de secours et de récupération des portefeuilles, et un mode test pour testnet4.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
