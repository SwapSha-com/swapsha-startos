import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:7',
  releaseNotes: {
    en_US:
      "The SHA-256 chain's coin is now called SHAcoin in the package text and on the swap page, in place of Spamcoin (D61). The description now says how mainnet swaps are switched on. Test software: not audited.",
    es_ES:
      'La moneda de la cadena SHA-256 se llama ahora SHAcoin en los textos del paquete y en la página de swaps, en lugar de Spamcoin (D61). La descripción explica ahora cómo se activan los swaps en mainnet. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Coin der SHA-256-Chain heißt jetzt SHAcoin in den Texten des Pakets und auf der Swap-Seite, statt Spamcoin (D61). Die Beschreibung sagt jetzt, wie Mainnet-Swaps eingeschaltet werden. Testsoftware: nicht geprüft.',
    pl_PL:
      'Moneta łańcucha SHA-256 nazywa się teraz SHAcoin w tekstach pakietu i na stronie swapów, zamiast Spamcoin (D61). Opis mówi teraz, jak włącza się swapy w sieci głównej. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La pièce de la chaîne SHA-256 s'appelle désormais SHAcoin dans les textes du paquet et sur la page de swap, au lieu de Spamcoin (D61). La description indique maintenant comment les swaps sur le mainnet sont activés. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
