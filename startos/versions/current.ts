import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:37',
  releaseNotes: {
    en_US:
      "For browsers that cannot save files: the rescue key step now offers the 12 words on every device, and a swap's rescue file can be taken as text to copy. Files are handed to the browser without opening a new tab. The guide in the swap page says so. Test software: not audited.",
    es_ES:
      'Para navegadores que no pueden guardar archivos: el paso de la clave de rescate ofrece ahora las 12 palabras en cualquier dispositivo, y el archivo de rescate de un intercambio puede tomarse como texto para copiar. Los archivos se entregan al navegador sin abrir una pestaña nueva. La guía de la página de intercambio lo explica. Software de prueba: no ha sido auditado.',
    de_DE:
      'Für Browser, die keine Dateien speichern können: Der Schritt mit dem Rettungsschlüssel bietet die 12 Wörter jetzt auf jedem Gerät an, und die Rettungsdatei eines Swaps kann als Text zum Kopieren übernommen werden. Dateien werden dem Browser übergeben, ohne einen neuen Tab zu öffnen. Die Anleitung auf der Swap-Seite erklärt es. Testsoftware: nicht geprüft.',
    pl_PL:
      'Dla przeglądarek, które nie mogą zapisywać plików: krok z kluczem ratunkowym oferuje teraz 12 słów na każdym urządzeniu, a plik ratunkowy wymiany można pobrać jako tekst do skopiowania. Pliki są przekazywane przeglądarce bez otwierania nowej karty. Przewodnik na stronie wymiany to opisuje. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Pour les navigateurs qui ne peuvent pas enregistrer de fichiers : l'étape de la clé de secours propose désormais les 12 mots sur tout appareil, et le fichier de secours d'un swap peut être pris sous forme de texte à copier. Les fichiers sont remis au navigateur sans ouvrir de nouvel onglet. Le guide de la page de swap l'explique. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
