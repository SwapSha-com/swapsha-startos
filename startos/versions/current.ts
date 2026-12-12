import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:13',
  releaseNotes: {
    en_US:
      "The swap page's unit switch names the coin sent: SPM when sending Spamcoin, BTC when sending Bitcoin (BLAKE2b). On mainnet, where Lightning swaps stay off until Phase 5, the Lightning health check no longer shows a failure when Lightning Fork does not answer; it says so and that chain swaps are not affected. The REPLAY_FLAGGED alert goes away once the user has refunded their lockup. A timed Lightning update that fails is logged without an unhandled error. Test software: not audited.",
    es_ES:
      'El selector de unidad de la página de swaps nombra la moneda enviada: SPM al enviar Spamcoin, BTC al enviar Bitcoin (BLAKE2b). En mainnet, donde los swaps Lightning siguen desactivados hasta la fase 5, la comprobación de Lightning ya no muestra un fallo cuando Lightning Fork no responde; lo indica y dice que los swaps entre cadenas no se ven afectados. La alerta REPLAY_FLAGGED desaparece cuando el usuario ha reembolsado su bloqueo. Una actualización periódica de Lightning que falla se registra sin un error no controlado. Software de prueba: no ha sido auditado.',
    de_DE:
      'Der Einheitenschalter der Swap-Seite nennt den gesendeten Coin: SPM beim Senden von Spamcoin, BTC beim Senden von Bitcoin (BLAKE2b). Im Mainnet, wo Lightning-Swaps bis Phase 5 aus bleiben, zeigt die Lightning-Prüfung keinen Fehler mehr, wenn Lightning Fork nicht antwortet; sie sagt es und dass Chain-Swaps nicht betroffen sind. Die Warnung REPLAY_FLAGGED verschwindet, sobald der Nutzer sein Lockup zurückerhalten hat. Eine zeitgesteuerte Lightning-Aktualisierung, die fehlschlägt, wird ohne unbehandelten Fehler protokolliert. Testsoftware: nicht geprüft.',
    pl_PL:
      'Przełącznik jednostek na stronie swapów nazywa wysyłaną monetę: SPM przy wysyłaniu Spamcoina, BTC przy wysyłaniu Bitcoina (BLAKE2b). W sieci głównej, gdzie swapy Lightning pozostają wyłączone do fazy 5, kontrola Lightning nie pokazuje już błędu, gdy Lightning Fork nie odpowiada; informuje o tym i o tym, że swapy między łańcuchami działają bez zmian. Alert REPLAY_FLAGGED znika, gdy użytkownik odzyska swoją blokadę. Okresowa aktualizacja Lightning, która się nie powiedzie, jest zapisywana w logu bez nieobsłużonego błędu. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Le sélecteur d'unité de la page de swap nomme la pièce envoyée : SPM pour un envoi de Spamcoin, BTC pour un envoi de Bitcoin (BLAKE2b). Sur le réseau principal, où les swaps Lightning restent désactivés jusqu'à la phase 5, le contrôle Lightning n'affiche plus d'échec quand Lightning Fork ne répond pas ; il le dit et précise que les swaps entre chaînes ne sont pas touchés. L'alerte REPLAY_FLAGGED disparaît une fois que l'utilisateur a récupéré son verrouillage. Une mise à jour Lightning périodique qui échoue est journalisée sans erreur non gérée. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
