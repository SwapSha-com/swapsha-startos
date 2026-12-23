import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:45',
  releaseNotes: {
    en_US:
      'On the Create Swap form the fees are shown in the coin received, with its unit and their share of the swap; the flip arrow swaps the two amounts; the smallest and largest swap show before an amount is typed. Test software: not audited.',
    es_ES:
      'En el formulario de intercambio las comisiones se muestran en la moneda recibida, con su unidad y su parte del intercambio; la flecha de inversión intercambia las dos cantidades; el intercambio mínimo y máximo aparecen antes de escribir una cantidad. Software de prueba: no ha sido auditado.',
    de_DE:
      'Im Swap-Formular stehen die Gebühren in der empfangenen Münze, mit ihrer Einheit und ihrem Anteil am Swap; der Umkehrpfeil tauscht die beiden Beträge; kleinster und größter Swap stehen da, bevor ein Betrag eingegeben wird. Testsoftware: nicht geprüft.',
    pl_PL:
      'W formularzu wymiany opłaty są pokazane w otrzymywanej monecie, z jednostką i udziałem w wymianie; strzałka odwrócenia zamienia obie kwoty; najmniejsza i największa wymiana są widoczne przed wpisaniem kwoty. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Sur le formulaire de swap, les frais sont affichés dans la pièce reçue, avec leur unité et leur part du swap ; la flèche d'inversion échange les deux montants ; le swap minimum et maximum s'affichent avant la saisie d'un montant. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
