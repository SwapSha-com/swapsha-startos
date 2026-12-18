import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:30',
  releaseNotes: {
    en_US:
      'While SwapSha makes no new swaps, the swap page says so at the top of every page and on the swap button, with the reason: no fresh market price, or swaps turned off or paused by the operator. A refused swap is explained in plain words. Swaps already made are not affected. Test software: not audited.',
    es_ES:
      'Mientras SwapSha no crea intercambios nuevos, la página lo indica en la parte superior de todas las páginas y en el botón de intercambio, con el motivo: no hay un precio de mercado reciente, o el operador ha desactivado o pausado los intercambios. Un intercambio rechazado se explica con palabras sencillas. Los intercambios ya creados no se ven afectados. Software de prueba: no ha sido auditado.',
    de_DE:
      'Solange SwapSha keine neuen Swaps erstellt, sagt die Swap-Seite das oben auf jeder Seite und auf dem Swap-Knopf, mit dem Grund: kein frischer Marktpreis, oder Swaps wurden vom Betreiber abgeschaltet oder pausiert. Ein abgelehnter Swap wird in einfachen Worten erklärt. Bereits erstellte Swaps sind nicht betroffen. Testsoftware: nicht geprüft.',
    pl_PL:
      'Gdy SwapSha nie tworzy nowych wymian, strona informuje o tym u góry każdej strony i na przycisku wymiany, podając powód: brak świeżej ceny rynkowej albo wymiany wyłączone lub wstrzymane przez operatora. Odrzucona wymiana jest wyjaśniana prostymi słowami. Utworzone już wymiany nie są tym objęte. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Tant que SwapSha ne crée pas de nouveaux swaps, la page l'indique en haut de chaque page et sur le bouton de swap, avec la raison : pas de prix de marché récent, ou swaps désactivés ou suspendus par l'opérateur. Un swap refusé est expliqué simplement. Les swaps déjà créés ne sont pas concernés. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
