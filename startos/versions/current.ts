import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:22',
  releaseNotes: {
    en_US:
      'When SwapSha stops, one part of the backend no longer writes the same error line over and over. On Dec 13 that flood, more than four million lines in half a minute, pushed everything else out of the log just when the log was needed. Nothing changes for swaps. Test software: not audited.',
    es_ES:
      'Cuando SwapSha se detiene, una parte del backend ya no escribe la misma línea de error una y otra vez. El 13 de diciembre esa avalancha, más de cuatro millones de líneas en medio minuto, expulsó todo lo demás del registro justo cuando hacía falta. Nada cambia para los swaps. Software de prueba: no ha sido auditado.',
    de_DE:
      'Wenn SwapSha stoppt, schreibt ein Teil des Backends nicht mehr immer wieder dieselbe Fehlerzeile. Am 13. Dezember verdrängte diese Flut, mehr als vier Millionen Zeilen in einer halben Minute, alles andere aus dem Log, gerade als es gebraucht wurde. Für Swaps ändert sich nichts. Testsoftware: nicht geprüft.',
    pl_PL:
      'Gdy SwapSha się zatrzymuje, jedna część backendu nie zapisuje już w kółko tej samej linii błędu. 13 grudnia ta lawina, ponad cztery miliony linii w pół minuty, wypchnęła z dziennika wszystko inne właśnie wtedy, gdy był potrzebny. Dla swapów nic się nie zmienia. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Quand SwapSha s'arrête, une partie du backend n'écrit plus sans cesse la même ligne d'erreur. Le 13 décembre, ce flot de plus de quatre millions de lignes en une demi-minute a chassé tout le reste du journal au moment où il était nécessaire. Rien ne change pour les swaps. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
