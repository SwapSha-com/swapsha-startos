import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:17',
  releaseNotes: {
    en_US:
      "The largest mainnet swap the operator can set with Set Limits is now 10,000,000 SHA-256 sats, up from 200,000 (D57, amended Dec 12: larger test swaps on the operator's own node, before the independent review). Nothing else changes; the limit in force stays as set until Set Limits is run. Test software: not audited.",
    es_ES:
      'El swap más grande en mainnet que el operador puede fijar con Set Limits es ahora de 10.000.000 de sats SHA-256, en lugar de 200.000 (D57, modificado el 12 de diciembre: swaps de prueba mayores en el nodo del propio operador, antes de la revisión independiente). Nada más cambia; el límite vigente sigue como está hasta que se ejecute Set Limits. Software de prueba: no ha sido auditado.',
    de_DE:
      'Der größte Mainnet-Swap, den der Betreiber mit Set Limits festlegen kann, beträgt jetzt 10.000.000 SHA-256-Sats statt 200.000 (D57, geändert am 12. Dezember: größere Test-Swaps auf dem eigenen Node des Betreibers, vor der unabhängigen Prüfung). Sonst ändert sich nichts; das geltende Limit bleibt, bis Set Limits ausgeführt wird. Testsoftware: nicht geprüft.',
    pl_PL:
      'Największy swap w sieci głównej, jaki operator może ustawić w Set Limits, to teraz 10 000 000 satów SHA-256 zamiast 200 000 (D57, zmienione 12 grudnia: większe swapy testowe na własnym węźle operatora, przed niezależnym przeglądem). Nic więcej się nie zmienia; obowiązujący limit pozostaje, dopóki nie zostanie uruchomione Set Limits. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Le plus grand swap sur le réseau principal que l'opérateur peut fixer avec Set Limits est désormais de 10 000 000 de sats SHA-256, au lieu de 200 000 (D57, modifié le 12 décembre : des swaps de test plus importants sur le propre nœud de l'opérateur, avant la revue indépendante). Rien d'autre ne change ; la limite en vigueur reste telle quelle jusqu'à l'exécution de Set Limits. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
