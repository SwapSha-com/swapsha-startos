import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:27',
  releaseNotes: {
    en_US:
      "New: Check my Spamcoin. Before you make a swap paid with Spamcoin, the page can run the provider's replay check on the coins at your address, so you know beforehand whether the swap would be turned down. For coins that fail, such as most Spamcoin from an exchange, it gives the steps that make them pass. Test software: not audited.",
    es_ES:
      'Nuevo: Comprobar mi Spamcoin. Antes de crear un intercambio pagado con Spamcoin, la página puede ejecutar la comprobación de repetición del proveedor sobre las monedas de tu dirección, para que sepas de antemano si el intercambio sería rechazado. Para las monedas que no pasan, como la mayoría de Spamcoin procedente de un exchange, indica los pasos para que pasen. Software de prueba: no ha sido auditado.',
    de_DE:
      'Neu: Meine Spamcoin prüfen. Bevor du einen mit Spamcoin bezahlten Swap erstellst, kann die Seite die Replay-Prüfung des Anbieters auf die Coins an deiner Adresse anwenden, damit du vorher weißt, ob der Swap abgelehnt würde. Für Coins, die durchfallen, etwa die meisten Spamcoin von einer Börse, nennt sie die Schritte, mit denen sie bestehen. Testsoftware: nicht geprüft.',
    pl_PL:
      'Nowość: Sprawdź moje Spamcoin. Zanim utworzysz wymianę opłacaną w Spamcoin, strona może uruchomić kontrolę powtórzeń dostawcy na monetach z twojego adresu, abyś z góry wiedział, czy wymiana zostałaby odrzucona. Dla monet, które nie przechodzą, jak większość Spamcoin z giełdy, podaje kroki, po których przejdą. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Nouveau : Vérifier mes Spamcoin. Avant de créer un échange payé en Spamcoin, la page peut lancer la vérification de rejeu du fournisseur sur les pièces de votre adresse, pour que vous sachiez à l'avance si l'échange serait refusé. Pour les pièces qui échouent, comme la plupart des Spamcoin venant d'une plateforme d'échange, elle donne les étapes pour qu'elles passent. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
