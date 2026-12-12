import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:15',
  releaseNotes: {
    en_US:
      "The swap page checks more by itself (B3, D66). Before it shows a payment address it checks the swap's two time limits against limits of its own: at least 30 minutes to claim and at most 48 hours until a refund. It always waits for one confirmation of the provider's lockup before it claims, and checks that lockup once more right before; the zero-conf setting is gone. A refused swap now shows its real reason in plain words. Test software: not audited.",
    es_ES:
      'La página de swaps comprueba más por sí misma (B3, D66). Antes de mostrar una dirección de pago comprueba los dos límites de tiempo del swap contra límites propios: al menos 30 minutos para cobrar y como máximo 48 horas hasta un reembolso. Siempre espera una confirmación del bloqueo del proveedor antes de cobrar, y vuelve a comprobar ese bloqueo justo antes; el ajuste zero-conf desaparece. Un swap rechazado muestra ahora su motivo real en palabras claras. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite prüft mehr selbst (B3, D66). Bevor sie eine Zahlungsadresse zeigt, prüft sie die beiden Zeitlimits des Swaps gegen eigene Grenzen: mindestens 30 Minuten zum Beanspruchen und höchstens 48 Stunden bis zu einer Rückerstattung. Sie wartet immer auf eine Bestätigung des Lockups des Anbieters, bevor sie beansprucht, und prüft dieses Lockup unmittelbar davor noch einmal; die Zero-Conf-Einstellung entfällt. Ein abgelehnter Swap zeigt jetzt seinen wirklichen Grund in klaren Worten. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona swapów sprawdza więcej sama (B3, D66). Zanim pokaże adres płatności, sprawdza dwa limity czasu swapu względem własnych granic: co najmniej 30 minut na odbiór i najwyżej 48 godzin do zwrotu. Zawsze czeka na jedno potwierdzenie blokady dostawcy, zanim odbierze, i tuż przedtem sprawdza tę blokadę jeszcze raz; ustawienie zero-conf znika. Odrzucony swap pokazuje teraz prawdziwy powód prostymi słowami. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap vérifie davantage par elle-même (B3, D66). Avant d'afficher une adresse de paiement, elle compare les deux limites de temps du swap à ses propres limites : au moins 30 minutes pour réclamer et au plus 48 heures jusqu'à un remboursement. Elle attend toujours une confirmation du verrouillage du fournisseur avant de réclamer, et revérifie ce verrouillage juste avant ; le réglage zero-conf disparaît. Un swap refusé affiche maintenant sa vraie raison en mots simples. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
