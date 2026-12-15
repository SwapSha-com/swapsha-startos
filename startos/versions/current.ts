import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:25',
  releaseNotes: {
    en_US:
      "The Rescue tab has a new form, \"Rescue with a swap's rescue file\": with your rescue key and a swap's rescue file it builds a refund or a claim, and this install's own two nodes find the lockup and send the transaction. The provider is not asked. The offline rescue page now has SwapSha's own look. Test software: not audited.",
    es_ES:
      "La pestaña Rescue tiene un formulario nuevo, «Rescue with a swap's rescue file»: con tu clave de rescate y el archivo de rescate de un swap construye un reembolso o un cobro, y los dos nodos de esta instalación encuentran el bloqueo y envían la transacción. No se consulta al proveedor. La página de rescate sin conexión tiene ahora el aspecto propio de SwapSha. Software de prueba: no ha sido auditado.",
    de_DE:
      "Der Tab Rescue hat ein neues Formular, „Rescue with a swap's rescue file“: aus deinem Rettungsschlüssel und der Rettungsdatei eines Swaps baut es eine Rückerstattung oder einen Claim, und die beiden eigenen Nodes dieser Installation finden das Lockup und senden die Transaktion. Der Anbieter wird nicht gefragt. Die Offline-Rettungsseite hat jetzt das Aussehen von SwapSha. Testsoftware: nicht geprüft.",
    pl_PL:
      "Zakładka Rescue ma nowy formularz „Rescue with a swap's rescue file”: z klucza ratunkowego i pliku ratunkowego swapu buduje zwrot albo odbiór środków, a dwa własne węzły tej instalacji znajdują blokadę i wysyłają transakcję. Dostawca nie jest o nic pytany. Strona ratunkowa offline ma teraz wygląd SwapSha. Oprogramowanie testowe: nie przeszło audytu.",
    fr_FR:
      "L'onglet Rescue a un nouveau formulaire, « Rescue with a swap's rescue file » : avec votre clé de secours et le fichier de secours d'un swap, il construit un remboursement ou une réclamation, et les deux nœuds de cette installation trouvent le verrouillage et envoient la transaction. Le fournisseur n'est pas sollicité. La page de secours hors ligne a désormais l'apparence de SwapSha. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
