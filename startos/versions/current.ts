import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:16',
  releaseNotes: {
    en_US:
      "The swap page reads the chains from your own two nodes (B4, D67). Block heights come from them, and before the page claims, your own node must show the provider's lockup in a block, paying the promised amount. While a node is not answering or not in sync, the page waits and says which one: no new swap and no claim until it is back. The new health check Own nodes shows the same. Refund fee rates come from your node too. Test software: not audited.",
    es_ES:
      'La página de swaps lee las cadenas de tus dos nodos propios (B4, D67). Las alturas de bloque vienen de ellos y, antes de cobrar, tu propio nodo debe mostrar el bloqueo del proveedor en un bloque, pagando la cantidad prometida. Mientras un nodo no responda o no esté sincronizado, la página espera y dice cuál: ningún swap nuevo y ningún cobro hasta que vuelva. La nueva comprobación de estado Nodos propios muestra lo mismo. Las comisiones de reembolso también vienen de tu nodo. Software de prueba: no ha sido auditado.',
    de_DE:
      'Die Swap-Seite liest die Chains von deinen beiden eigenen Nodes (B4, D67). Die Blockhöhen kommen von ihnen, und bevor die Seite beansprucht, muss dein eigener Node das Lockup des Anbieters in einem Block zeigen, mit dem zugesagten Betrag. Solange ein Node nicht antwortet oder nicht synchron ist, wartet die Seite und sagt, welcher: kein neuer Swap und kein Beanspruchen, bis er zurück ist. Die neue Zustandsprüfung Eigene Nodes zeigt dasselbe. Auch die Gebührensätze für Rückerstattungen kommen von deinem Node. Testsoftware: nicht geprüft.',
    pl_PL:
      'Strona swapów czyta łańcuchy z twoich dwóch własnych węzłów (B4, D67). Wysokości bloków pochodzą z nich, a zanim strona odbierze środki, twój własny węzeł musi pokazać blokadę dostawcy w bloku, z obiecaną kwotą. Dopóki węzeł nie odpowiada lub nie jest zsynchronizowany, strona czeka i mówi, który: żadnego nowego swapu i żadnego odbioru, aż wróci. Nowa kontrola stanu Własne węzły pokazuje to samo. Stawki opłat za zwroty też pochodzą z twojego węzła. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "La page de swap lit les chaînes depuis vos deux propres nœuds (B4, D67). Les hauteurs de bloc viennent d'eux et, avant de réclamer, votre propre nœud doit montrer le verrouillage du fournisseur dans un bloc, payant le montant promis. Tant qu'un nœud ne répond pas ou n'est pas synchronisé, la page attend et dit lequel : aucun nouveau swap et aucune réclamation jusqu'à son retour. Le nouveau contrôle d'état Nœuds propres montre la même chose. Les taux de frais des remboursements viennent aussi de votre nœud. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
