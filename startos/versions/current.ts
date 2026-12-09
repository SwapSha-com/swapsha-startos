import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:5',
  releaseNotes: {
    en_US:
      "Replay checks: the check that a user's lockup exists on one chain only now runs only as long as the swap can still be locked in time, then refuses the swap so the user can refund right away. It writes its progress to the log every 30 seconds and, when it passes, the proof. SwapSha no longer locks its side with fewer than 3 blocks left before the swap's timeout. Reads from the nodes are tried again after a dropped connection. Spamcoin lockups get a bitcoin: payment link (D58), and the version check accepts Knots SHA-256 32.1 and Lightning Fork 0.21.8. Test software: not audited.",
    es_ES:
      'Comprobaciones de repetición: la comprobación de que el bloqueo de un usuario existe en una sola cadena ahora solo dura mientras el swap aún pueda bloquearse a tiempo; después rechaza el swap, para que el usuario pueda reembolsar enseguida. Escribe su progreso en el registro cada 30 segundos y, cuando pasa, la prueba. SwapSha ya no bloquea su parte cuando quedan menos de 3 bloques para el plazo del swap. Las lecturas de los nodos se repiten tras una conexión cortada. Los bloqueos en Spamcoin tienen un enlace de pago bitcoin: (D58), y la comprobación de versiones acepta Knots SHA-256 32.1 y Lightning Fork 0.21.8. Software de prueba: no ha sido auditado.',
    de_DE:
      'Replay-Prüfungen: Die Prüfung, ob der Lockup eines Nutzers nur auf einer Chain existiert, läuft jetzt nur so lange, wie der Swap noch rechtzeitig gesperrt werden kann; danach lehnt sie den Swap ab, sodass der Nutzer sofort zurückerstatten kann. Sie schreibt alle 30 Sekunden ihren Fortschritt ins Log und, wenn sie besteht, den Nachweis. SwapSha sperrt seine Seite nicht mehr, wenn bis zum Timeout des Swaps weniger als 3 Blöcke bleiben. Lesezugriffe auf die Nodes werden nach einer abgebrochenen Verbindung wiederholt. Spamcoin-Lockups bekommen einen bitcoin:-Zahlungslink (D58), und die Versionsprüfung akzeptiert Knots SHA-256 32.1 und Lightning Fork 0.21.8. Testsoftware: nicht geprüft.',
    pl_PL:
      'Kontrole powtórzeń: sprawdzenie, czy blokada użytkownika istnieje tylko w jednym łańcuchu, trwa teraz tylko tak długo, jak swap można jeszcze zablokować na czas; potem odrzuca swap, więc użytkownik może od razu wykonać zwrot. Co 30 sekund zapisuje postęp w logu, a gdy kończy się powodzeniem, także dowód. SwapSha nie blokuje już swojej strony, gdy do limitu czasu swapu zostało mniej niż 3 bloki. Odczyty z węzłów są ponawiane po zerwanym połączeniu. Blokady w Spamcoin dostają link płatności bitcoin: (D58), a sprawdzanie wersji akceptuje Knots SHA-256 32.1 i Lightning Fork 0.21.8. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Contrôles de rejeu : la vérification qu'un verrouillage d'utilisateur n'existe que sur une seule chaîne ne dure désormais que tant que le swap peut encore être verrouillé à temps ; ensuite elle refuse le swap, pour que l'utilisateur puisse se faire rembourser tout de suite. Elle écrit sa progression dans le journal toutes les 30 secondes et, quand elle réussit, la preuve. SwapSha ne verrouille plus sa part lorsqu'il reste moins de 3 blocs avant le délai du swap. Les lectures auprès des nœuds sont refaites après une connexion coupée. Les verrouillages en Spamcoin ont un lien de paiement bitcoin: (D58), et le contrôle de version accepte Knots SHA-256 32.1 et Lightning Fork 0.21.8. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
