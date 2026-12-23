import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:41',
  releaseNotes: {
    en_US:
      "Spamcoin's small unit is now called Spamsuits on every page, and sats is Bitcoin's (BLAKE2b) alone. The unit switch and the fee sign take the sent coin's colour: Spamcoin orange, or the gold of the Bitcoin (BLAKE2b) coin. Test software: not audited.",
    es_ES:
      'La unidad pequeña de Spamcoin se llama ahora Spamsuits en todas las páginas, y sats queda solo para Bitcoin (BLAKE2b). El selector de unidad y el signo de la comisión toman el color de la moneda enviada: naranja para Spamcoin, dorado para Bitcoin (BLAKE2b). Software de prueba: no ha sido auditado.',
    de_DE:
      'Die kleine Einheit von Spamcoin heißt jetzt auf allen Seiten Spamsuits, und sats bleibt Bitcoin (BLAKE2b) vorbehalten. Der Einheitenschalter und das Gebührenzeichen tragen die Farbe der gesendeten Münze: Orange für Spamcoin, Gold für Bitcoin (BLAKE2b). Testsoftware: nicht geprüft.',
    pl_PL:
      'Mała jednostka Spamcoin nazywa się teraz na każdej stronie Spamsuits, a sats zostaje tylko dla Bitcoin (BLAKE2b). Przełącznik jednostek i znak opłaty mają kolor wysyłanej monety: pomarańczowy dla Spamcoin, złoty dla Bitcoin (BLAKE2b). Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La petite unité de Spamcoin s'appelle désormais Spamsuits sur toutes les pages, et sats reste réservé à Bitcoin (BLAKE2b). Le sélecteur d'unité et le signe des frais prennent la couleur de la pièce envoyée : orange pour Spamcoin, or pour Bitcoin (BLAKE2b). Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
