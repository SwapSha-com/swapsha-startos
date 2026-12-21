import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:38',
  releaseNotes: {
    en_US:
      "Checking a payment with a long history no longer stalls the server. At each step SwapSha now asks its node for one transaction's data where it used to read a whole block, which had slowed the whole server for minutes and made a health check time out. A check's last log line says how the data was read. The swap page now shows a swap in four numbered steps and counts the confirmations of SwapSha's lockup, where it used to repeat one message. Test software: not audited.",
    es_ES:
      'Comprobar un pago con un historial largo ya no bloquea el servidor. En cada paso SwapSha pide ahora a su nodo los datos de una sola transacción, donde antes leía un bloque entero, lo que ralentizaba todo el servidor durante minutos y hacía que una comprobación de estado agotara su tiempo. La última línea de registro de una comprobación indica cómo se leyeron los datos. La página de intercambio muestra ahora un intercambio en cuatro pasos numerados y cuenta las confirmaciones del bloqueo de SwapSha, donde antes repetía un solo mensaje. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Prüfung einer Zahlung mit langer Vorgeschichte blockiert den Server nicht mehr. Bei jedem Schritt fragt SwapSha seinen Node jetzt nach den Daten einer einzelnen Transaktion, wo es bisher einen ganzen Block las; das hatte den ganzen Server minutenlang gebremst und eine Zustandsprüfung in die Zeitüberschreitung laufen lassen. Die letzte Protokollzeile einer Prüfung sagt, wie die Daten gelesen wurden. Die Swap-Seite zeigt einen Swap jetzt in vier nummerierten Schritten und zählt die Bestätigungen der Transaktion, mit der SwapSha seine Coins sperrt, wo sie bisher eine einzige Meldung wiederholte. Testsoftware: nicht geprüft.',
    pl_PL:
      'Sprawdzanie płatności o długiej historii nie blokuje już serwera. Na każdym kroku SwapSha pyta teraz swój węzeł o dane jednej transakcji, zamiast czytać cały blok, co spowalniało cały serwer na kilka minut i powodowało przekroczenie czasu kontroli stanu. Ostatnia linia dziennika sprawdzenia podaje, jak odczytano dane. Strona wymiany pokazuje teraz wymianę w czterech ponumerowanych krokach i liczy potwierdzenia blokady SwapSha, zamiast powtarzać jeden komunikat. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La vérification d'un paiement à l'historique long ne bloque plus le serveur. À chaque étape, SwapSha demande désormais à son nœud les données d'une seule transaction, là où il lisait un bloc entier, ce qui ralentissait tout le serveur pendant des minutes et faisait expirer un contrôle d'état. La dernière ligne de journal d'une vérification indique comment les données ont été lues. La page de swap montre désormais un swap en quatre étapes numérotées et compte les confirmations du verrouillage de SwapSha, là où elle répétait un seul message. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
