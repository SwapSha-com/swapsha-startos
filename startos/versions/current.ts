import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:6',
  releaseNotes: {
    en_US:
      'New Swap page interface: the SwapSha web page, served by this package over LAN and Tor with the API on the same address, so it needs no setup. The page is built for mainnet and is off in test mode. Test software: not audited.',
    es_ES:
      'Nueva interfaz Página de swaps: la página web de SwapSha, servida por este paquete por LAN y Tor junto con la API en la misma dirección, así que no necesita configuración. La página está hecha para mainnet y se apaga en modo de prueba. Software de prueba: no ha sido auditado.',
    de_DE:
      'Neue Schnittstelle Swap-Seite: die SwapSha-Webseite, von diesem Paket über LAN und Tor zusammen mit der API unter derselben Adresse bereitgestellt, daher ohne Einrichtung. Die Seite ist für das Mainnet gebaut und im Testmodus aus. Testsoftware: nicht geprüft.',
    pl_PL:
      'Nowy interfejs Strona swapów: strona internetowa SwapSha, udostępniana przez ten pakiet w sieci LAN i przez Tor razem z API pod tym samym adresem, więc nie wymaga konfiguracji. Strona jest zbudowana dla mainnetu i w trybie testowym jest wyłączona. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Nouvelle interface Page de swap : la page web de SwapSha, servie par ce paquet en LAN et par Tor avec l'API à la même adresse, donc sans configuration. La page est construite pour le mainnet et désactivée en mode test. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
