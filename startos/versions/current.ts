import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:31',
  releaseNotes: {
    en_US:
      "The dashboard's wording is cleaned up: project shorthand is gone from health checks, actions and alerts. The Instructions page gains two sections, on looking after SwapSha and on what to do when something goes wrong. Test software: not audited.",
    es_ES:
      'Se ha limpiado la redacción del panel: las comprobaciones de estado, las acciones y los avisos ya no usan abreviaturas internas del proyecto. La página de instrucciones tiene dos secciones nuevas: cómo cuidar de SwapSha y qué hacer cuando algo va mal. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Texte des Dashboards sind bereinigt: Statusprüfungen, Aktionen und Warnungen enthalten keine projektinternen Kürzel mehr. Die Anleitungsseite hat zwei neue Abschnitte: wie man SwapSha betreut und was zu tun ist, wenn etwas schiefgeht. Testsoftware: nicht geprüft.',
    pl_PL:
      'Uporządkowano teksty panelu: kontrole stanu, akcje i alerty nie zawierają już wewnętrznych skrótów projektu. Strona instrukcji ma dwie nowe sekcje: jak dbać o SwapSha i co robić, gdy coś pójdzie nie tak. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Les textes du tableau de bord sont nettoyés : les contrôles d'état, les actions et les alertes n'emploient plus d'abréviations internes au projet. La page d'instructions gagne deux sections : comment veiller sur SwapSha et que faire quand quelque chose ne va pas. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
