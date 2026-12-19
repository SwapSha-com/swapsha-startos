import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:35',
  releaseNotes: {
    en_US:
      'SwapSha now waits for two confirmations of a payment on the BLAKE2b chain before it locks its own coins, so a BTC to Spamcoin swap takes about one block longer. A payment on the SHA-256 chain still needs one. The swap page explains two more kinds of refusal in plain words (a chain running at an unusual pace, and a payment that did not confirm in time) and says that the payment is refunded. Test software: not audited.',
    es_ES:
      'SwapSha espera ahora dos confirmaciones de un pago en la cadena BLAKE2b antes de bloquear sus propias monedas, por lo que un intercambio de BTC a Spamcoin tarda aproximadamente un bloque más. Un pago en la cadena SHA-256 sigue necesitando una. La página de intercambio explica con palabras sencillas dos tipos más de rechazo (una cadena con un ritmo anómalo y un pago que no se confirmó a tiempo) e indica que el pago se reembolsa. Software de prueba: no ha sido auditado.',
    de_DE:
      'SwapSha wartet jetzt auf zwei Bestätigungen einer Zahlung auf der BLAKE2b-Chain, bevor es die eigenen Coins sperrt; ein Swap von BTC zu Spamcoin dauert dadurch etwa einen Block länger. Eine Zahlung auf der SHA-256-Chain braucht weiterhin eine. Die Swap-Seite erklärt zwei weitere Arten von Ablehnung in einfachen Worten (eine Chain mit ungewöhnlichem Tempo und eine Zahlung, die nicht rechtzeitig bestätigt wurde) und sagt, dass die Zahlung zurückerstattet wird. Testsoftware: nicht geprüft.',
    pl_PL:
      'SwapSha czeka teraz na dwa potwierdzenia płatności w łańcuchu BLAKE2b, zanim zablokuje własne monety, więc wymiana BTC na Spamcoin trwa o około jeden blok dłużej. Płatność w łańcuchu SHA-256 nadal wymaga jednego. Strona wymiany wyjaśnia prostymi słowami dwa kolejne rodzaje odmowy (łańcuch o nietypowym tempie oraz płatność, która nie została potwierdzona na czas) i informuje, że płatność jest zwracana. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "SwapSha attend désormais deux confirmations d'un paiement sur la chaîne BLAKE2b avant de verrouiller ses propres pièces ; un swap de BTC vers Spamcoin prend donc environ un bloc de plus. Un paiement sur la chaîne SHA-256 n'en demande toujours qu'une. La page de swap explique en mots simples deux autres types de refus (une chaîne au rythme inhabituel et un paiement non confirmé à temps) et indique que le paiement est remboursé. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
