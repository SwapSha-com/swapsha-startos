import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:24',
  releaseNotes: {
    en_US:
      'The offline rescue page is now a form in six steps, one on screen at a time, and it no longer puts a rescue key on the screen: download it again from the Rescue tab. The swap page now warns that Spamcoin which came out of an exchange will likely be turned down, since its history is too long to check before the provider locks. Test software: not audited.',
    es_ES:
      'La página de rescate sin conexión es ahora un formulario de seis pasos, uno en pantalla cada vez, y ya no muestra la clave de rescate: descárgala de nuevo desde la pestaña Rescue. La página de swaps avisa ahora de que el Spamcoin que salió de un exchange probablemente será rechazado, porque su historial es demasiado largo para comprobarlo antes de que el proveedor bloquee. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Offline-Rettungsseite ist jetzt ein Formular in sechs Schritten, jeweils einer auf dem Bildschirm, und zeigt den Rettungsschlüssel nicht mehr an: lade sie im Tab Rescue erneut herunter. Die Swap-Seite warnt jetzt, dass Spamcoin aus einer Börse wahrscheinlich abgelehnt wird, weil seine Vorgeschichte zu lang ist, um sie zu prüfen, bevor der Anbieter sperrt. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona ratunkowa offline jest teraz formularzem w sześciu krokach, po jednym na ekranie, i nie pokazuje już klucza ratunkowego: pobierz ją ponownie z zakładki Rescue. Strona swapów ostrzega teraz, że Spamcoin pochodzący z giełdy zostanie prawdopodobnie odrzucony, bo jego historia jest zbyt długa, by ją sprawdzić, zanim dostawca zablokuje środki. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de secours hors ligne est maintenant un formulaire en six étapes, une seule à l'écran à la fois, et elle n'affiche plus la clé de secours : téléchargez-la de nouveau depuis l'onglet Rescue. La page de swap avertit désormais que le Spamcoin sorti d'une plateforme d'échange sera probablement refusé, son historique étant trop long à vérifier avant que le fournisseur ne verrouille. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
