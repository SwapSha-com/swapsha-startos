import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:36',
  releaseNotes: {
    en_US:
      'The swap page has a Guide, in its menu: what a first-time user needs to know before swapping, from the rescue key and checking Spamcoin to refusals, refunds and how long they take. Test software: not audited.',
    es_ES:
      'La página de intercambio tiene una Guía en su menú: lo que un usuario nuevo necesita saber antes de intercambiar, desde la clave de rescate y la comprobación de Spamcoin hasta los rechazos, los reembolsos y cuánto tardan. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite hat im Menü eine Anleitung: was man vor dem ersten Swap wissen muss, vom Rettungsschlüssel und der Prüfung von Spamcoin bis zu Ablehnungen, Rückerstattungen und deren Dauer. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona wymiany ma w menu Przewodnik: co nowy użytkownik powinien wiedzieć przed wymianą, od klucza ratunkowego i sprawdzania Spamcoin po odmowy, zwroty i czas ich trwania. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap propose un Guide dans son menu : ce qu'un nouvel utilisateur doit savoir avant de swapper, de la clé de secours et la vérification des Spamcoin aux refus, aux remboursements et à leur durée. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
