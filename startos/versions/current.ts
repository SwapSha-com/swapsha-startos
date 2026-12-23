import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:47',
  releaseNotes: {
    en_US:
      'In the Fees and rate drop-down on the Create Swap form, the coin signs no longer overlap the amounts. Test software: not audited.',
    es_ES:
      'En el desplegable de comisiones y tipo de cambio del formulario de intercambio, los signos de la moneda ya no se superponen a las cantidades. Software de prueba: no ha sido auditado.',
    de_DE:
      'Im Ausklappbereich für Gebühren und Kurs im Swap-Formular überdecken die Münzzeichen die Beträge nicht mehr. Testsoftware: nicht geprüft.',
    pl_PL:
      'W rozwijanej sekcji opłat i kursu w formularzu wymiany znaki monet nie nachodzą już na kwoty. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      'Dans la section dépliante des frais et du taux du formulaire de swap, les signes des pièces ne recouvrent plus les montants. Logiciel de test : non audité.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
