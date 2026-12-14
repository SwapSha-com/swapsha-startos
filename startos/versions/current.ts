import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:23',
  releaseNotes: {
    en_US:
      "The Swap page now hands out an offline rescue page: one file to save and keep with your rescue key. From the 12 words and a swap's rescue file it builds a refund, or a claim, without this install and without the network; you send the transaction yourself. It is offered on the Rescue tab and where a swap's rescue file is saved. Test software: not audited.",
    es_ES:
      'La página de swaps ofrece ahora una página de rescate sin conexión: un solo archivo para guardar junto a tu clave de rescate. Con las 12 palabras y el archivo de rescate de un swap construye un reembolso, o un cobro, sin esta instalación y sin red; la transacción la envías tú. Se ofrece en la pestaña Rescue y donde se guarda el archivo de rescate de un swap. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite bietet jetzt eine Offline-Rettungsseite an: eine einzelne Datei, die du zusammen mit deinem Rettungsschlüssel aufbewahrst. Aus den 12 Wörtern und der Rettungsdatei eines Swaps baut sie eine Rückerstattung oder einen Claim, ohne diese Installation und ohne Netz; die Transaktion sendest du selbst. Sie wird im Tab Rescue angeboten und dort, wo die Rettungsdatei eines Swaps gespeichert wird. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona swapów oferuje teraz stronę ratunkową offline: jeden plik, który przechowujesz razem z kluczem ratunkowym. Z 12 słów i pliku ratunkowego swapu buduje zwrot albo odbiór środków, bez tej instalacji i bez sieci; transakcję wysyłasz samodzielnie. Jest dostępna w zakładce Rescue oraz tam, gdzie zapisuje się plik ratunkowy swapu. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap propose maintenant une page de secours hors ligne : un seul fichier à conserver avec votre clé de secours. À partir des 12 mots et du fichier de secours d'un swap, elle construit un remboursement, ou une réclamation, sans cette installation et sans réseau ; vous envoyez la transaction vous-même. Elle est proposée dans l'onglet Rescue et là où le fichier de secours d'un swap est enregistré. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
