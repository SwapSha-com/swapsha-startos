import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:8',
  releaseNotes: {
    en_US:
      "The swap page now names both coins with their chains, Spamcoin (SHA-256) and Bitcoin (BLAKE2b), in the swap form, the coin list and under each swap's ID, after the community poll of Dec 9 (D62). Spamcoin's ticker is SPM. The package description, instructions and README say Spamcoin (SPM) too, in place of SHAcoin. Test software: not audited.",
    es_ES:
      'La página de swaps nombra ahora las dos monedas con su cadena, Spamcoin (SHA-256) y Bitcoin (BLAKE2b), en el formulario, en la lista de monedas y bajo el ID de cada swap, tras la encuesta de la comunidad del 9 de diciembre (D62). El ticker de Spamcoin es SPM. La descripción del paquete, las instrucciones y el README dicen también Spamcoin (SPM), en lugar de SHAcoin. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite nennt jetzt beide Coins mit ihrer Chain, Spamcoin (SHA-256) und Bitcoin (BLAKE2b), im Swap-Formular, in der Coin-Liste und unter der ID jedes Swaps, nach der Community-Umfrage vom 9. Dezember (D62). Der Ticker von Spamcoin ist SPM. Auch die Paketbeschreibung, die Anleitung und die README sagen Spamcoin (SPM) statt SHAcoin. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona swapów podaje teraz obie monety z ich łańcuchem, Spamcoin (SHA-256) i Bitcoin (BLAKE2b), w formularzu swapu, na liście monet i pod identyfikatorem każdego swapu, po ankiecie społeczności z 9 grudnia (D62). Ticker Spamcoina to SPM. Opis pakietu, instrukcje i README także mówią Spamcoin (SPM) zamiast SHAcoin. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap nomme désormais les deux pièces avec leur chaîne, Spamcoin (SHA-256) et Bitcoin (BLAKE2b), dans le formulaire, dans la liste des pièces et sous l'identifiant de chaque swap, après le sondage de la communauté du 9 décembre (D62). Le ticker de Spamcoin est SPM. La description du paquet, les instructions et le README disent aussi Spamcoin (SPM), au lieu de SHAcoin. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
