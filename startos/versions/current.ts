import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:12',
  releaseNotes: {
    en_US:
      "The check that a user's lockup exists on its own chain only (D18) now reads the coin's history level by level, so the nearest proof is found first. A payment from a wallet that merged provable coins with coins of a long history (for example coins withdrawn from an exchange) is no longer refused because the long history happened to come first (D63). Test software: not audited.",
    es_ES:
      'La comprobación de que el bloqueo de un usuario existe solo en su propia cadena (D18) lee ahora el historial de la moneda nivel por nivel, de modo que la prueba más cercana se encuentra primero. Un pago desde un monedero que unió monedas demostrables con monedas de historial largo (por ejemplo, retiradas de un exchange) ya no se rechaza porque el historial largo resultó ir primero (D63). Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Prüfung, dass das Lockup eines Nutzers nur auf seiner eigenen Chain existiert (D18), liest die Historie des Coins jetzt Ebene für Ebene, sodass der nächstliegende Beweis zuerst gefunden wird. Eine Zahlung aus einer Wallet, die beweisbare Coins mit Coins langer Historie zusammengelegt hat (etwa von einer Börse abgehobene), wird nicht mehr abgelehnt, nur weil die lange Historie zufällig zuerst kam (D63). Testsoftware: nicht geprüft.',
    pl_PL:
      'Sprawdzenie, czy blokada użytkownika istnieje tylko na jego własnym łańcuchu (D18), czyta teraz historię monety poziom po poziomie, więc najbliższy dowód jest znajdowany najpierw. Płatność z portfela, który połączył monety dające się udowodnić z monetami o długiej historii (np. wypłaconymi z giełdy), nie jest już odrzucana tylko dlatego, że długa historia trafiła się jako pierwsza (D63). Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La vérification qu'un verrouillage d'utilisateur n'existe que sur sa propre chaîne (D18) lit désormais l'historique de la pièce niveau par niveau, de sorte que la preuve la plus proche est trouvée en premier. Un paiement depuis un portefeuille qui a réuni des pièces prouvables et des pièces à l'historique long (par exemple retirées d'une plateforme d'échange) n'est plus refusé parce que l'historique long se trouvait en premier (D63). Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
