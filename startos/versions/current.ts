import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:11',
  releaseNotes: {
    en_US:
      "The checks SwapSha runs before it locks (that a user's lockup exists on its own chain only, and that SwapSha's own coins do) no longer hold up other swaps: while one swap is being checked, other swaps can still be claimed, expired and refunded (D59). Checks that must read a lockup's history from the node take turns, one at a time, so the node is not loaded by several at once; a lockup that proves itself, such as one signed with SIGHASH_UNIFIED, never waits. Test software: not audited.",
    es_ES:
      'Las comprobaciones que SwapSha hace antes de bloquear (que el bloqueo de un usuario existe solo en su propia cadena, y que las monedas de SwapSha también) ya no detienen a los demás swaps: mientras se comprueba un swap, los otros pueden seguir cobrándose, caducando y reembolsándose (D59). Las comprobaciones que deben leer del nodo el historial de un bloqueo se turnan, de una en una, para no cargar el nodo con varias a la vez; un bloqueo que se prueba por sí mismo, como uno firmado con SIGHASH_UNIFIED, nunca espera. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Prüfungen, die SwapSha vor dem eigenen Lockup durchführt (dass das Lockup eines Nutzers nur auf seiner eigenen Chain existiert und die Coins von SwapSha ebenso), halten andere Swaps nicht mehr auf: Während ein Swap geprüft wird, können andere weiterhin beansprucht, abgelaufen und rückerstattet werden (D59). Prüfungen, die die Historie eines Lockups vom Node lesen müssen, wechseln sich ab, eine nach der anderen, damit der Node nicht von mehreren zugleich belastet wird; ein Lockup, das sich selbst beweist, etwa eines mit SIGHASH_UNIFIED-Signatur, wartet nie. Testsoftware: nicht geprüft.',
    pl_PL:
      'Sprawdzenia, które SwapSha wykonuje przed własną blokadą (czy blokada użytkownika istnieje tylko na jego łańcuchu i czy monety SwapSha również), nie wstrzymują już innych swapów: gdy jeden swap jest sprawdzany, inne mogą być nadal odbierane, wygasać i być zwracane (D59). Sprawdzenia, które muszą odczytać z węzła historię blokady, czekają na swoją kolej, po jednym naraz, aby nie obciążać węzła kilkoma jednocześnie; blokada, która dowodzi się sama, na przykład podpisana SIGHASH_UNIFIED, nigdy nie czeka. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Les vérifications que SwapSha effectue avant de verrouiller (que le verrouillage d'un utilisateur n'existe que sur sa propre chaîne, et les pièces de SwapSha aussi) ne retiennent plus les autres swaps : pendant qu'un swap est vérifié, les autres peuvent toujours être réclamés, expirer et être remboursés (D59). Les vérifications qui doivent lire sur le nœud l'historique d'un verrouillage passent à tour de rôle, une à la fois, pour ne pas charger le nœud avec plusieurs en même temps ; un verrouillage qui se prouve lui-même, par exemple signé avec SIGHASH_UNIFIED, n'attend jamais. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
