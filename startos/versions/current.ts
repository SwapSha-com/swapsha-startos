import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:53',
  releaseNotes: {
    en_US:
      'When the node refuses a claim of SwapSha, or is down at that moment, the claim is tried again at every block and after a restart. A swap whose payment went back to the user is marked as failed. The coins of SwapSha are only judged once both nodes have caught up. Test software: not audited.',
    es_ES:
      'Cuando el nodo rechaza un cobro de SwapSha, o no responde en ese momento, el cobro se intenta de nuevo en cada bloque y después de un reinicio. Un swap cuyo pago volvió al usuario se marca como fallido. Las monedas de SwapSha solo se comprueban cuando los dos nodos están al día. Software de prueba: no ha sido auditado.',
    de_DE:
      'Lehnt der Node eine Einlösung von SwapSha ab oder ist er gerade nicht erreichbar, wird sie bei jedem Block und nach einem Neustart erneut versucht. Ein Swap, dessen Zahlung an den Nutzer zurückging, gilt als fehlgeschlagen. Die Coins von SwapSha werden erst geprüft, wenn beide Nodes auf dem neuesten Stand sind. Testsoftware: nicht geprüft.',
    pl_PL:
      'Gdy węzeł odrzuci odbiór środków przez SwapSha albo akurat nie działa, odbiór jest ponawiany przy każdym bloku i po ponownym uruchomieniu. Swap, którego płatność wróciła do użytkownika, jest oznaczany jako nieudany. Monety SwapSha są sprawdzane dopiero wtedy, gdy oba węzły są zsynchronizowane. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Quand le nœud refuse un encaissement de SwapSha, ou ne répond pas à ce moment-là, l'encaissement est retenté à chaque bloc et après un redémarrage. Un swap dont le paiement est revenu à l'utilisateur est marqué comme échoué. Les pièces de SwapSha ne sont vérifiées qu'une fois les deux nœuds à jour. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
