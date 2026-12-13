import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:21',
  releaseNotes: {
    en_US:
      "Lightning Fork can now lock, unlock or restart without SwapSha restarting, so a swap in progress is no longer cut off by it. SwapSha reads Lightning Fork's address once when it starts; the backend keeps trying it and reconnects by itself, and the Lightning health check says when SwapSha has to be restarted to take up a Lightning Fork that was away when it started. Chain swaps never used Lightning Fork. Also: the Swaps check and Swaps Overview show the rate with six digits. Test software: not audited.",
    es_ES:
      'Lightning Fork puede ahora bloquearse, desbloquearse o reiniciarse sin que SwapSha se reinicie, de modo que ya no corta un swap en curso. SwapSha lee la dirección de Lightning Fork una sola vez al arrancar; el backend sigue intentándolo y se reconecta por sí solo, y la comprobación Lightning indica cuándo hay que reiniciar SwapSha para conectar un Lightning Fork que no estaba disponible al arrancar. Los swaps en cadena nunca usaron Lightning Fork. Además: la comprobación Swaps y Swaps Overview muestran el tipo con seis cifras. Software de prueba: no ha sido auditado.',
    de_DE:
      'Lightning Fork kann jetzt gesperrt, entsperrt oder neu gestartet werden, ohne dass SwapSha neu startet; ein laufender Swap wird dadurch nicht mehr unterbrochen. SwapSha liest die Adresse von Lightning Fork einmal beim Start; das Backend versucht es weiter und verbindet sich von selbst wieder, und die Prüfung Lightning sagt, wann SwapSha neu gestartet werden muss, um ein Lightning Fork zu übernehmen, das beim Start nicht da war. Chain-Swaps haben Lightning Fork nie benutzt. Außerdem: Die Prüfung Swaps und Swaps Overview zeigen den Kurs mit sechs Stellen. Testsoftware: nicht geprüft.',
    pl_PL:
      'Lightning Fork może się teraz blokować, odblokowywać lub uruchamiać ponownie bez ponownego uruchamiania SwapSha, więc nie przerywa już trwającego swapu. SwapSha odczytuje adres Lightning Fork raz przy starcie; backend próbuje dalej i łączy się samoczynnie, a kontrola Lightning mówi, kiedy trzeba ponownie uruchomić SwapSha, aby podłączyć Lightning Fork, którego nie było przy starcie. Swapy on-chain nigdy nie używały Lightning Fork. Ponadto: kontrola Swaps i Swaps Overview pokazują kurs z sześcioma cyframi. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Lightning Fork peut désormais se verrouiller, se déverrouiller ou redémarrer sans que SwapSha redémarre : un swap en cours n'est donc plus coupé par lui. SwapSha lit l'adresse de Lightning Fork une seule fois au démarrage ; le backend réessaie et se reconnecte de lui-même, et le contrôle Lightning indique quand il faut redémarrer SwapSha pour prendre en compte un Lightning Fork absent au démarrage. Les swaps on-chain n'ont jamais utilisé Lightning Fork. Par ailleurs : le contrôle Swaps et Swaps Overview affichent le taux avec six chiffres. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
