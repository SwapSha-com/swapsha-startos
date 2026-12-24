import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:50',
  releaseNotes: {
    en_US:
      'The QR scanner on the swap page shows the live camera picture on an iPhone; the camera button fits inside the address box. Test software: not audited.',
    es_ES:
      'El escáner QR de la página de intercambio muestra la imagen de la cámara en directo en un iPhone; el botón de la cámara cabe dentro de la casilla de dirección. Software de prueba: no ha sido auditado.',
    de_DE:
      'Der QR-Scanner der Swap-Seite zeigt auf einem iPhone das Live-Bild der Kamera; die Kamera-Schaltfläche passt in das Adressfeld. Testsoftware: nicht geprüft.',
    pl_PL:
      'Skaner QR na stronie wymiany pokazuje na iPhonie obraz z aparatu na żywo; przycisk aparatu mieści się w polu adresu. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Le scanner QR de la page de swap affiche l'image de la caméra en direct sur un iPhone ; le bouton caméra tient dans le champ d'adresse. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
