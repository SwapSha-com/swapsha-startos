import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:3',
  releaseNotes: {
    en_US:
      'Mainnet swaps can be switched on with Allow Mainnet Swaps (D57): chain swaps only, at most 200,000 SHA-256 sats each, and Stop Mainnet Swaps turns them off again. Timeouts now use the measured block pace of both mainnet chains. Test software: not audited.',
    es_ES:
      'Los swaps en mainnet se pueden activar con Permitir swaps en mainnet (D57): solo swaps en cadena, de como máximo 200.000 sats SHA-256 cada uno, y Detener swaps en mainnet los vuelve a desactivar. Los plazos usan ahora el ritmo de bloques medido en las dos cadenas de mainnet. Software de prueba: no ha sido auditado.',
    de_DE:
      'Mainnet-Swaps lassen sich mit Mainnet-Swaps erlauben einschalten (D57): nur Chain-Swaps, höchstens 200.000 SHA-256-Sats pro Swap, und Mainnet-Swaps stoppen schaltet sie wieder ab. Die Timeouts nutzen jetzt das gemessene Blocktempo beider Mainnet-Chains. Testsoftware: nicht geprüft.',
    pl_PL:
      'Swapy na mainnecie można włączyć akcją Zezwól na swapy na mainnecie (D57): tylko swapy łańcuchowe, najwyżej 200 000 satów SHA-256 każdy, a Zatrzymaj swapy na mainnecie znów je wyłącza. Limity czasu korzystają teraz ze zmierzonego tempa bloków obu łańcuchów mainnetu. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      'Les swaps sur le mainnet peuvent être activés avec Autoriser les swaps sur le mainnet (D57) : swaps on-chain uniquement, au plus 200 000 sats SHA-256 chacun, et Arrêter les swaps sur le mainnet les désactive de nouveau. Les délais utilisent désormais le rythme de blocs mesuré sur les deux chaînes du mainnet. Logiciel de test : non audité.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
