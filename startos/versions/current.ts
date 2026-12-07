import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:2',
  releaseNotes: {
    en_US:
      'Uses far less memory when catching up on blocks after time offline: blocks are now fetched 4 at a time instead of 64. Test software: not audited, and swaps on mainnet are switched off.',
    es_ES:
      'Usa mucha menos memoria al ponerse al día con los bloques tras un tiempo desconectado: ahora los bloques se piden de 4 en 4 en lugar de 64. Software de prueba: no ha sido auditado y los intercambios en mainnet están desactivados.',
    de_DE:
      'Braucht beim Aufholen von Blöcken nach einer Offline-Zeit viel weniger Speicher: Blöcke werden jetzt zu viert statt zu 64 abgerufen. Testsoftware: nicht geprüft, und Swaps im Mainnet sind abgeschaltet.',
    pl_PL:
      'Zużywa znacznie mniej pamięci przy nadrabianiu bloków po przerwie: bloki są teraz pobierane po 4 zamiast po 64. Oprogramowanie testowe: nie przeszło audytu, a wymiany w sieci głównej są wyłączone.',
    fr_FR:
      'Utilise beaucoup moins de mémoire pour rattraper les blocs après une période hors ligne : les blocs sont désormais récupérés par 4 au lieu de 64. Logiciel de test : non audité, et les échanges sur le mainnet sont désactivés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
