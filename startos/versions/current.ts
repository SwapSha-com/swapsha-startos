import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:51',
  releaseNotes: {
    en_US:
      'SwapSha holds a market price back when it moves more than 5% in one step, and new swaps wait until it has held. Test mode cannot be entered while a mainnet swap is open. Address scans asked for by the swap page leave the nodes time for other work. Test software: not audited.',
    es_ES:
      'SwapSha retiene un precio de mercado que se mueve más de un 5% de una vez, y los swaps nuevos esperan hasta que se mantenga. No se puede entrar en el modo de prueba con un swap de mainnet abierto. Los escaneos de direcciones que pide la página de intercambio dejan tiempo a los nodos para otras tareas. Software de prueba: no ha sido auditado.',
    de_DE:
      'SwapSha hält einen Marktpreis zurück, der sich in einem Schritt um mehr als 5% bewegt; neue Swaps warten, bis er gehalten hat. Der Testmodus lässt sich nicht starten, solange ein Mainnet-Swap offen ist. Adress-Scans der Swap-Seite lassen den Nodes Zeit für andere Arbeit. Testsoftware: nicht geprüft.',
    pl_PL:
      'SwapSha wstrzymuje cenę rynkową, która zmieni się jednorazowo o ponad 5%, a nowe swapy czekają, aż się utrzyma. Trybu testowego nie można włączyć, dopóki swap w mainnecie jest otwarty. Skanowanie adresów zlecane przez stronę wymiany zostawia węzłom czas na inną pracę. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "SwapSha retient un prix du marché qui bouge de plus de 5 % d'un coup, et les nouveaux swaps attendent qu'il ait tenu. Le mode test ne peut pas être activé tant qu'un swap du mainnet est ouvert. Les analyses d'adresses demandées par la page de swap laissent aux nœuds du temps pour le reste. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
