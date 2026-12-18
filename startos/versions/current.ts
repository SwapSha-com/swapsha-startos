import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:29',
  releaseNotes: {
    en_US:
      'The swap page now shows a clear alert across the top of every page while the market price is not updating and new swaps are paused. Swaps already made are not affected. Test software: not audited.',
    es_ES:
      'La página de intercambio muestra ahora un aviso claro en la parte superior de todas las páginas mientras el precio de mercado no se actualiza y los intercambios nuevos están en pausa. Los intercambios ya creados no se ven afectados. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite zeigt jetzt oben auf jeder Seite einen deutlichen Hinweis, solange der Marktpreis nicht aktualisiert wird und neue Swaps pausieren. Bereits erstellte Swaps sind nicht betroffen. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona wymiany pokazuje teraz wyraźne ostrzeżenie u góry każdej strony, gdy cena rynkowa nie jest aktualizowana, a nowe wymiany są wstrzymane. Utworzone już wymiany nie są tym objęte. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap affiche maintenant une alerte claire en haut de chaque page tant que le prix de marché n'est pas mis à jour et que les nouveaux swaps sont suspendus. Les swaps déjà créés ne sont pas concernés. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
