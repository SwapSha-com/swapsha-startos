import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:33',
  releaseNotes: {
    en_US:
      "Second round of fixes from the outside code review. The swap page names the chain a payment belongs on, and refuses to pay or claim without its own nodes for both chains. SwapSha refuses to sign for a currency it has no signing rule for, asks the other chain about a payment once more right before it locks its own coins, and refuses a swap whose checks cannot run. A node that fails to answer at startup is no longer taken for a SHA-256 node. The public coin check can no longer fill SwapSha's store of proofs. Test software: not audited.",
    es_ES:
      'Segunda ronda de correcciones de la revisión externa del código. La página de intercambio indica a qué cadena corresponde un pago y se niega a pagar o cobrar sin nodos propios para ambas cadenas. SwapSha se niega a firmar para una moneda sin regla de firma, vuelve a preguntar a la otra cadena por un pago justo antes de bloquear sus propias monedas y rechaza un intercambio cuyas comprobaciones no pueden ejecutarse. Un nodo que no responde al arrancar ya no se toma por un nodo SHA-256. La comprobación pública de monedas ya no puede llenar el almacén de pruebas de SwapSha. Software de prueba: no ha sido auditado.',
    de_DE:
      'Zweite Runde von Korrekturen aus der externen Code-Prüfung. Die Swap-Seite nennt die Chain, auf die eine Zahlung gehört, und verweigert Zahlung und Claim ohne eigene Nodes für beide Chains. SwapSha signiert nicht für eine Währung ohne Signaturregel, fragt die andere Chain unmittelbar vor dem Sperren der eigenen Coins noch einmal nach einer Zahlung und lehnt einen Swap ab, dessen Prüfungen nicht laufen können. Ein Node, der beim Start nicht antwortet, gilt nicht mehr als SHA-256-Node. Die öffentliche Coin-Prüfung kann den Beweisspeicher von SwapSha nicht mehr füllen. Testsoftware: nicht geprüft.',
    pl_PL:
      'Druga runda poprawek po zewnętrznym przeglądzie kodu. Strona wymiany podaje, do którego łańcucha należy płatność, i odmawia płatności oraz odbioru bez własnych węzłów dla obu łańcuchów. SwapSha odmawia podpisu dla waluty bez reguły podpisu, jeszcze raz pyta drugi łańcuch o płatność tuż przed zablokowaniem własnych monet i odrzuca wymianę, której sprawdzenia nie mogą się wykonać. Węzeł, który nie odpowiada przy starcie, nie jest już uznawany za węzeł SHA-256. Publiczne sprawdzanie monet nie może już zapełnić magazynu dowodów SwapSha. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Deuxième série de corrections issues de la revue de code externe. La page de swap indique la chaîne à laquelle appartient un paiement et refuse de payer ou de réclamer sans ses propres nœuds pour les deux chaînes. SwapSha refuse de signer pour une monnaie sans règle de signature, interroge de nouveau l'autre chaîne sur un paiement juste avant de verrouiller ses propres pièces et refuse un swap dont les vérifications ne peuvent pas s'exécuter. Un nœud qui ne répond pas au démarrage n'est plus pris pour un nœud SHA-256. La vérification publique des pièces ne peut plus remplir le stock de preuves de SwapSha. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
