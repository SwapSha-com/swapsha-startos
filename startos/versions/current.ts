import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:43',
  releaseNotes: {
    en_US:
      'SwapSha now locks its coins only after two confirmations of a payment on either chain; a Spamcoin to Bitcoin (BLAKE2b) swap takes about ten minutes longer. Test software: not audited.',
    es_ES:
      'SwapSha bloquea ahora sus monedas solo tras dos confirmaciones del pago en cualquiera de las cadenas; un intercambio de Spamcoin a Bitcoin (BLAKE2b) tarda unos diez minutos más. Software de prueba: no ha sido auditado.',
    de_DE:
      'SwapSha sperrt seine Coins jetzt erst nach zwei Bestätigungen einer Zahlung auf beiden Ketten; ein Swap von Spamcoin zu Bitcoin (BLAKE2b) dauert etwa zehn Minuten länger. Testsoftware: nicht geprüft.',
    pl_PL:
      'SwapSha blokuje teraz swoje monety dopiero po dwóch potwierdzeniach płatności na każdym z łańcuchów; wymiana Spamcoin na Bitcoin (BLAKE2b) trwa około dziesięciu minut dłużej. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "SwapSha ne verrouille désormais ses pièces qu'après deux confirmations d'un paiement sur l'une ou l'autre chaîne ; un swap de Spamcoin vers Bitcoin (BLAKE2b) prend environ dix minutes de plus. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
