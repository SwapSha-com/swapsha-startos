import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:42',
  releaseNotes: {
    en_US:
      "A chain swap's price now holds for 20 minutes: a payment SwapSha first sees later is not swapped and comes back by refund. The payment screen says by when to pay. Test software: not audited.",
    es_ES:
      'El precio de un intercambio entre cadenas vale ahora 20 minutos: un pago que SwapSha ve por primera vez más tarde no se intercambia y se devuelve por reembolso. La pantalla de pago indica la hora límite. Software de prueba: no ha sido auditado.',
    de_DE:
      'Der Preis eines Swaps zwischen Ketten gilt jetzt 20 Minuten: Eine Zahlung, die SwapSha erst später sieht, wird nicht getauscht und per Rückerstattung zurückgegeben. Die Zahlungsseite nennt die Frist. Testsoftware: nicht geprüft.',
    pl_PL:
      'Cena wymiany między łańcuchami obowiązuje teraz 20 minut: płatność, którą SwapSha zobaczy później, nie jest wymieniana i wraca przez zwrot. Ekran płatności podaje termin. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Le prix d'un swap entre chaînes vaut désormais 20 minutes : un paiement que SwapSha voit pour la première fois plus tard n'est pas échangé et revient par remboursement. L'écran de paiement indique l'heure limite. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
