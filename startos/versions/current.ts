import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:44',
  releaseNotes: {
    en_US:
      'After a swap expires, the refund on the swap page waits by itself while SwapSha takes its own coins back, and says so, instead of showing an error. The step list no longer shows 0 confirmations when it does not know the count. Test software: not audited.',
    es_ES:
      'Tras expirar un intercambio, el reembolso en la página espera por sí solo mientras SwapSha recupera sus propias monedas, y lo indica, en lugar de mostrar un error. La lista de pasos ya no muestra 0 confirmaciones cuando no conoce la cifra. Software de prueba: no ha sido auditado.',
    de_DE:
      'Nach Ablauf eines Swaps wartet die Rückerstattung auf der Swap-Seite von selbst, während SwapSha seine eigenen Coins zurückholt, und sagt das, statt einen Fehler zu zeigen. Die Schrittliste zeigt keine 0 Bestätigungen mehr, wenn sie die Zahl nicht kennt. Testsoftware: nicht geprüft.',
    pl_PL:
      'Po wygaśnięciu wymiany zwrot na stronie czeka sam, aż SwapSha odbierze swoje monety, i informuje o tym zamiast pokazywać błąd. Lista kroków nie pokazuje już 0 potwierdzeń, gdy nie zna ich liczby. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Après l'expiration d'un swap, le remboursement sur la page attend de lui-même pendant que SwapSha reprend ses propres pièces, et l'indique, au lieu d'afficher une erreur. La liste des étapes n'affiche plus 0 confirmation quand elle ne connaît pas le nombre. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
