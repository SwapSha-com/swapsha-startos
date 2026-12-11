import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:10',
  releaseNotes: {
    en_US:
      "Each check that a user's lockup exists on its own chain only (D18) now has limits, so a lockup paid from a wallet with a long history (such as an exchange's) can no longer take the server down: at 200 transactions, 10,000 block filters or 10 old blocks from peers the check stops and refuses the lockup, and the user refunds it with SwapSha's help (D63). The check also looks at nearer history first. Reading what the last blocks took (D60) no longer adds load to a busy node. Test software: not audited.",
    es_ES:
      'Cada comprobación de que el bloqueo de un usuario existe solo en su propia cadena (D18) tiene ahora límites, para que un bloqueo pagado desde un monedero con un historial largo (como el de un exchange) ya no pueda tumbar el servidor: al llegar a 200 transacciones, 10.000 filtros de bloque o 10 bloques antiguos pedidos a pares, la comprobación se detiene y rechaza el bloqueo, y el usuario lo reembolsa con la ayuda de SwapSha (D63). La comprobación también mira primero el historial más cercano. Leer lo que pagaron los últimos bloques (D60) ya no añade carga a un nodo ocupado. Software de prueba: no ha sido auditado.',
    de_DE:
      'Jede Prüfung, dass das Lockup eines Nutzers nur auf seiner eigenen Chain existiert (D18), hat jetzt Grenzen, damit ein Lockup, das aus einer Wallet mit langer Historie (etwa der einer Börse) bezahlt wurde, den Server nicht mehr lahmlegen kann: Bei 200 Transaktionen, 10.000 Blockfiltern oder 10 alten Blöcken von Peers hört die Prüfung auf und lehnt das Lockup ab, und der Nutzer erhält es mit Hilfe von SwapSha zurück (D63). Die Prüfung sieht sich außerdem zuerst die nähere Historie an. Das Lesen dessen, was die letzten Blöcke gezahlt haben (D60), belastet einen ausgelasteten Node nicht mehr zusätzlich. Testsoftware: nicht geprüft.',
    pl_PL:
      'Każde sprawdzenie, czy blokada użytkownika istnieje tylko na jego własnym łańcuchu (D18), ma teraz limity, więc blokada opłacona z portfela o długiej historii (np. giełdowego) nie może już położyć serwera: po 200 transakcjach, 10 000 filtrów bloków lub 10 starych blokach od peerów sprawdzanie zatrzymuje się i odrzuca blokadę, a użytkownik odzyskuje środki z pomocą SwapSha (D63). Sprawdzanie najpierw patrzy też na bliższą historię. Odczyt tego, ile płaciły ostatnie bloki (D60), nie obciąża już dodatkowo zajętego węzła. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Chaque vérification qu'un verrouillage d'utilisateur n'existe que sur sa propre chaîne (D18) a désormais des limites, pour qu'un verrouillage payé depuis un portefeuille à l'historique long (comme celui d'une plateforme d'échange) ne puisse plus faire tomber le serveur : à 200 transactions, 10 000 filtres de blocs ou 10 anciens blocs demandés aux pairs, la vérification s'arrête et refuse le verrouillage, et l'utilisateur le récupère avec l'aide de SwapSha (D63). La vérification regarde aussi d'abord l'historique le plus proche. La lecture de ce qu'ont payé les derniers blocs (D60) n'ajoute plus de charge à un nœud occupé. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
