import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:39',
  releaseNotes: {
    en_US:
      "The swap page lists a chain swap as numbered steps beside the current one, shows the transaction IDs with a copy button, counts the confirmations of SwapSha's lockup as a bar, and says the coins are received only once the claim has its first confirmation. A refusal names the chains in full. Test software: not audited.",
    es_ES:
      'La página de intercambio muestra un intercambio entre cadenas como pasos numerados junto al paso actual, muestra los ID de transacción con un botón para copiarlos, cuenta las confirmaciones del bloqueo de SwapSha en una barra y solo dice que las monedas se recibieron cuando la reclamación tiene su primera confirmación. Un rechazo nombra las cadenas completas. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite zeigt einen Swap zwischen Ketten als nummerierte Schritte neben dem aktuellen Schritt, zeigt die Transaktions-IDs mit einer Schaltfläche zum Kopieren, zählt die Bestätigungen der Sperre von SwapSha als Balken und meldet den Empfang erst, wenn die Einlösung ihre erste Bestätigung hat. Eine Ablehnung nennt die Ketten vollständig. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona wymiany pokazuje wymianę między łańcuchami jako ponumerowane kroki obok bieżącego, pokazuje identyfikatory transakcji z przyciskiem kopiowania, liczy potwierdzenia blokady SwapSha na pasku i podaje, że monety dotarły, dopiero gdy odbiór ma pierwsze potwierdzenie. Odmowa podaje pełne nazwy łańcuchów. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap montre un swap entre chaînes en étapes numérotées à côté de l'étape en cours, affiche les identifiants de transaction avec un bouton pour les copier, compte les confirmations du verrouillage de SwapSha sur une barre et n'annonce la réception qu'une fois la réclamation confirmée une première fois. Un refus nomme les chaînes en entier. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
