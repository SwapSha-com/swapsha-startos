import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:46',
  releaseNotes: {
    en_US:
      'On the Create Swap form the fees and the rate move into a drop-down under the Create Swap button, closed until opened; the unit switch is centered under the amounts; the smallest and largest swap show under the title. Test software: not audited.',
    es_ES:
      'En el formulario de intercambio, las comisiones y el tipo de cambio pasan a un desplegable bajo el botón Create Swap, cerrado hasta que se abre; el selector de unidad queda centrado bajo las cantidades; el intercambio mínimo y máximo aparecen bajo el título. Software de prueba: no ha sido auditado.',
    de_DE:
      'Im Swap-Formular stehen Gebühren und Kurs jetzt in einem Ausklappbereich unter der Schaltfläche Create Swap, geschlossen bis zum Öffnen; der Einheitenschalter steht mittig unter den Beträgen; kleinster und größter Swap stehen unter dem Titel. Testsoftware: nicht geprüft.',
    pl_PL:
      'W formularzu wymiany opłaty i kurs są teraz w rozwijanej sekcji pod przyciskiem Create Swap, zamkniętej do czasu otwarcia; przełącznik jednostek jest wyśrodkowany pod kwotami; najmniejsza i największa wymiana są widoczne pod tytułem. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Sur le formulaire de swap, les frais et le taux passent dans une section dépliante sous le bouton Create Swap, fermée tant qu'on ne l'ouvre pas ; le sélecteur d'unité est centré sous les montants ; le swap minimum et maximum s'affichent sous le titre. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
