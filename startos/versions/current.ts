import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:32',
  releaseNotes: {
    en_US:
      "First fixes from an outside code review. A swap's two time limits now hold even if the BLAKE2b chain runs ten times faster or slower for a while, and no swap starts or locks while either chain's pace is off. In exchange, a failed swap's refund opens after about two and a half to three days. There is more room to claim: SwapSha's own lockup lasts 18 blocks, and claims are refused when too few blocks are left. Swaps without an amount are turned off. Test software: not audited.",
    es_ES:
      'Primeras correcciones de una revisión externa del código. Los dos límites de tiempo de un intercambio se mantienen aunque la cadena BLAKE2b vaya diez veces más rápida o más lenta durante un tiempo, y ningún intercambio empieza ni se bloquea mientras el ritmo de alguna de las cadenas es anómalo. A cambio, el reembolso de un intercambio fallido se abre tras unos dos días y medio a tres. Hay más margen para cobrar: el bloqueo propio de SwapSha dura 18 bloques, y los cobros se rechazan cuando quedan muy pocos bloques. Los intercambios sin importe están desactivados. Software de prueba: no ha sido auditado.',
    de_DE:
      'Erste Korrekturen aus einer externen Code-Prüfung. Die beiden Fristen eines Swaps halten jetzt auch dann, wenn die BLAKE2b-Chain eine Zeit lang zehnmal schneller oder langsamer läuft, und kein Swap beginnt oder wird gesperrt, solange das Tempo einer der Chains abweicht. Dafür öffnet sich die Rückerstattung eines gescheiterten Swaps erst nach etwa zweieinhalb bis drei Tagen. Es gibt mehr Zeit zum Einlösen: Der eigene Lockup von SwapSha läuft 18 Blöcke, und Claims werden abgelehnt, wenn zu wenige Blöcke übrig sind. Swaps ohne Betrag sind abgeschaltet. Testsoftware: nicht geprüft.',
    pl_PL:
      'Pierwsze poprawki po zewnętrznym przeglądzie kodu. Oba limity czasu wymiany działają teraz także wtedy, gdy łańcuch BLAKE2b przez pewien czas biegnie dziesięć razy szybciej lub wolniej, a żadna wymiana nie zaczyna się ani nie jest blokowana, gdy tempo któregoś łańcucha odbiega od normy. W zamian zwrot po nieudanej wymianie otwiera się po około dwóch i pół do trzech dni. Jest więcej czasu na odbiór: własna blokada SwapSha trwa 18 bloków, a odbiór jest odrzucany, gdy zostało zbyt mało bloków. Wymiany bez kwoty są wyłączone. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Premières corrections issues d'une revue de code externe. Les deux délais d'un swap tiennent désormais même si la chaîne BLAKE2b va dix fois plus vite ou plus lentement pendant un temps, et aucun swap ne démarre ni n'est verrouillé tant que le rythme d'une des chaînes est anormal. En contrepartie, le remboursement d'un swap échoué s'ouvre après environ deux jours et demi à trois jours. Il y a plus de marge pour réclamer : le verrouillage propre à SwapSha dure 18 blocs, et les réclamations sont refusées quand il reste trop peu de blocs. Les swaps sans montant sont désactivés. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
