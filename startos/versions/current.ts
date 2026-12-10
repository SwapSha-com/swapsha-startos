import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:9',
  releaseNotes: {
    en_US:
      "SwapSha's claims of users' lockups now start from what the last blocks took, not only the node's estimate, and are watched until they confirm: a slow claim is replaced at a higher fee before the user's refund opens (D60). Swaps Overview lists claims still waiting to confirm, and Alerts warns when one is close to the user's refund or was lost. The swap page's fee floor also applies to the provider's estimate. Test software: not audited.",
    es_ES:
      'Los cobros de SwapSha de los bloqueos de los usuarios parten ahora de lo que pagaron los últimos bloques, no solo de la estimación del nodo, y se vigilan hasta que se confirman: un cobro lento se sustituye por otro con más comisión antes de que se abra el reembolso del usuario (D60). El Resumen de swaps muestra los cobros pendientes de confirmar, y Alertas avisa cuando uno está cerca del reembolso del usuario o se perdió. El mínimo de comisión de la página de swaps se aplica también a la estimación del proveedor. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Claims von SwapSha für Lockups der Nutzer gehen jetzt von dem aus, was die letzten Blöcke gezahlt haben, nicht nur von der Schätzung des Nodes, und werden bis zur Bestätigung beobachtet: Ein langsamer Claim wird vor der Rückerstattung des Nutzers durch einen mit höherer Gebühr ersetzt (D60). Die Swap-Übersicht zeigt Claims, die noch auf Bestätigung warten, und Warnungen meldet, wenn einer nahe an der Rückerstattung des Nutzers ist oder verloren ging. Die Mindestgebühr der Swap-Seite gilt auch für die Schätzung des Anbieters. Testsoftware: nicht geprüft.',
    pl_PL:
      'Odbiory SwapSha z blokad użytkowników zaczynają teraz od tego, ile płaciły ostatnie bloki, a nie tylko od szacunku węzła, i są obserwowane aż do potwierdzenia: wolny odbiór jest zastępowany innym z wyższą opłatą, zanim otworzy się zwrot użytkownika (D60). Przegląd swapów pokazuje odbiory czekające na potwierdzenie, a Alerty ostrzegają, gdy któryś jest blisko zwrotu użytkownika lub został utracony. Minimalna opłata strony swapów dotyczy też szacunku dostawcy. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Les réclamations de SwapSha sur les verrouillages des utilisateurs partent désormais de ce qu'ont payé les derniers blocs, et pas seulement de l'estimation du nœud, et sont suivies jusqu'à leur confirmation : une réclamation lente est remplacée par une autre avec des frais plus élevés avant que le remboursement de l'utilisateur ne soit possible (D60). L'aperçu des swaps liste les réclamations en attente de confirmation, et Alertes prévient quand l'une est proche du remboursement de l'utilisateur ou a été perdue. Le plancher de frais de la page de swap s'applique aussi à l'estimation du fournisseur. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
