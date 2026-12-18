import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:28',
  releaseNotes: {
    en_US:
      "Swaps Overview now shows when SwapSha's own lockup of a chain swap expires, which is the nearer limit. Libraries with known flaws are updated in the backend. On the Check my Spamcoin page, the steps no longer ask for a coin that passes when one is already at the address. Test software: not audited.",
    es_ES:
      'El resumen de intercambios muestra ahora cuándo vence el bloqueo propio de SwapSha en un intercambio entre cadenas, que es el límite más cercano. Se han actualizado en el backend bibliotecas con fallos conocidos. En la página Comprobar mi Spamcoin, los pasos ya no piden una moneda que pase cuando ya hay una en la dirección. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Übersicht zeigt jetzt, wann der eigene Lockup von SwapSha bei einem Chain-Swap abläuft; das ist die nähere Frist. Im Backend wurden Bibliotheken mit bekannten Schwachstellen aktualisiert. Auf der Seite Meine Spamcoin prüfen verlangen die Schritte keine bestehende Coin mehr, wenn bereits eine an der Adresse liegt. Testsoftware: nicht geprüft.',
    pl_PL:
      'Przegląd wymian pokazuje teraz, kiedy wygasa własna blokada SwapSha w wymianie między łańcuchami; to bliższy termin. W backendzie zaktualizowano biblioteki ze znanymi błędami. Na stronie Sprawdź moje Spamcoin kroki nie proszą już o monetę, która przechodzi, gdy taka jest już pod adresem. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "L'aperçu des swaps indique maintenant quand expire le verrouillage propre à SwapSha dans un swap entre chaînes, qui est la limite la plus proche. Des bibliothèques aux failles connues sont mises à jour dans le backend. Sur la page Vérifier mes Spamcoin, les étapes ne demandent plus une pièce qui passe quand il y en a déjà une à l'adresse. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
