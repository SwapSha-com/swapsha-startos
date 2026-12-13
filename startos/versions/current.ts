import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:19',
  releaseNotes: {
    en_US:
      'The swap page now works with a rate other than one for one: its quote, limits and fee line follow the rate set with Set Rate and Fees, as the backend already did. Until now the page quoted one for one at any rate and then refused the swap. Also new in the page: before the payment address is shown, it has you save a small rescue file for the swap (B5, stage 1); with your rescue key, that file is what a refund needs if the provider is gone. Test software: not audited.',
    es_ES:
      'La página de swaps funciona ahora con un tipo distinto de uno por uno: su cotización, sus límites y su línea de comisiones siguen el tipo fijado con Set Rate and Fees, como ya hacía el backend. Hasta ahora la página cotizaba uno por uno con cualquier tipo y luego rechazaba el swap. También nuevo en la página: antes de mostrar la dirección de pago, te pide guardar un pequeño archivo de rescate del swap (B5, etapa 1); con tu clave de rescate, ese archivo es lo que necesita un reembolso si el proveedor desaparece. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite arbeitet jetzt auch mit einem anderen Kurs als eins zu eins: Angebot, Limits und Gebührenzeile folgen dem mit Set Rate and Fees gesetzten Kurs, wie es das Backend bereits tat. Bisher rechnete die Seite bei jedem Kurs eins zu eins und lehnte den Swap dann ab. Ebenfalls neu auf der Seite: Bevor die Zahlungsadresse gezeigt wird, lässt sie dich eine kleine Rettungsdatei für den Swap speichern (B5, Stufe 1); zusammen mit deinem Rettungsschlüssel ist diese Datei das, was eine Rückerstattung braucht, wenn der Anbieter weg ist. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona swapów działa teraz także z kursem innym niż jeden do jednego: jej wycena, limity i wiersz opłat podążają za kursem ustawionym w Set Rate and Fees, tak jak robił to już backend. Dotąd strona liczyła jeden do jednego przy każdym kursie, a potem odrzucała swap. Nowość na stronie: zanim pokaże adres płatności, prosi o zapisanie małego pliku ratunkowego dla swapu (B5, etap 1); razem z twoim kluczem ratunkowym ten plik jest tym, czego potrzebuje zwrot, gdy dostawca zniknie. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap fonctionne désormais avec un taux autre que un pour un : son devis, ses limites et sa ligne de frais suivent le taux fixé avec Set Rate and Fees, comme le faisait déjà le backend. Jusqu'ici la page calculait un pour un quel que soit le taux, puis refusait le swap. Autre nouveauté de la page : avant d'afficher l'adresse de paiement, elle vous fait enregistrer un petit fichier de secours pour le swap (B5, étape 1) ; avec votre clé de secours, ce fichier est ce qu'il faut pour un remboursement si le fournisseur disparaît. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
