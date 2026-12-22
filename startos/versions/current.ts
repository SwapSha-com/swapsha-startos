import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:40',
  releaseNotes: {
    en_US:
      "The swap page now shows the payment's transaction ID with its copy button, which 3.13.0:39 left out, and no longer shows an empty line above the current step. On a phone the logo has room at the screen's edge and long words no longer widen the page; a page that stalls while loading over Tor offers a Reload button and reloads itself once. Test software: not audited.",
    es_ES:
      'La página de intercambio muestra ahora el ID de transacción del pago con su botón para copiarlo, que la 3.13.0:39 omitía, y ya no muestra una línea vacía sobre el paso actual. En un teléfono el logotipo tiene margen junto al borde y las palabras largas ya no ensanchan la página; una página que se detiene al cargar por Tor ofrece un botón para recargar y se recarga sola una vez. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite zeigt jetzt die Transaktions-ID der Zahlung mit ihrer Schaltfläche zum Kopieren, die in 3.13.0:39 fehlte, und keine leere Zeile mehr über dem aktuellen Schritt. Auf einem Telefon hat das Logo Abstand zum Rand, und lange Wörter verbreitern die Seite nicht mehr; eine Seite, die beim Laden über Tor hängen bleibt, bietet eine Schaltfläche zum Neuladen und lädt sich einmal selbst neu. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona wymiany pokazuje teraz identyfikator transakcji płatności z przyciskiem kopiowania, którego brakowało w 3.13.0:39, i nie pokazuje już pustej linii nad bieżącym krokiem. Na telefonie logo ma margines przy krawędzi, a długie słowa nie poszerzają już strony; strona, która utknie podczas ładowania przez Tor, pokazuje przycisk odświeżenia i raz odświeża się sama. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap affiche désormais l'identifiant de transaction du paiement avec son bouton pour le copier, absent de la 3.13.0:39, et n'affiche plus de ligne vide au-dessus de l'étape en cours. Sur un téléphone, le logo a de la marge au bord de l'écran et les mots longs n'élargissent plus la page ; une page bloquée au chargement par Tor propose un bouton pour recharger et se recharge seule une fois. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
