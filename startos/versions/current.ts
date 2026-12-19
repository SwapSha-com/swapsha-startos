import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:34',
  releaseNotes: {
    en_US:
      "Third round of fixes from the outside code review. The swap page now sets the fee of your claim from your own node, not from what the provider locked: if the network asks for more, the difference comes out of what you receive, up to 2 percent, and above that the page waits. It prepares a claim that needs no provider before the provider learns the swap's secret. The page no longer creates or claims a swap without an amount. A node that cannot be asked no longer counts as a no in the coinbase check, and swaps wait while the newest block is stamped into the future. The rescue form refuses a claim with fewer than 4 blocks left. Test software: not audited.",
    es_ES:
      'Tercera ronda de correcciones de la revisión externa del código. La página de intercambio fija ahora la comisión de su cobro según su propio nodo, no según lo que bloqueó el proveedor: si la red pide más, la diferencia sale de lo que usted recibe, hasta un 2 por ciento, y por encima de eso la página espera. Prepara un cobro que no necesita al proveedor antes de que este conozca el secreto del intercambio. La página ya no crea ni cobra un intercambio sin importe. Un nodo al que no se puede consultar ya no cuenta como un no en la comprobación de coinbase, y los intercambios esperan mientras el bloque más reciente lleve una hora futura. El formulario de rescate rechaza un cobro con menos de 4 bloques restantes. Software de prueba: no ha sido auditado.',
    de_DE:
      'Dritte Runde von Korrekturen aus der externen Code-Prüfung. Die Swap-Seite legt die Gebühr Ihres Claims jetzt nach Ihrem eigenen Node fest, nicht nach dem, was der Anbieter gesperrt hat: Verlangt das Netzwerk mehr, geht die Differenz von Ihrem Empfangsbetrag ab, bis zu 2 Prozent, und darüber wartet die Seite. Sie bereitet einen Claim vor, der keinen Anbieter braucht, bevor der Anbieter das Geheimnis des Swaps erfährt. Die Seite erstellt und löst keinen Swap ohne Betrag mehr ein. Ein Node, der nicht gefragt werden kann, gilt bei der Coinbase-Prüfung nicht mehr als Nein, und Swaps warten, solange der neueste Block einen Zeitstempel in der Zukunft trägt. Das Rettungsformular lehnt einen Claim mit weniger als 4 verbleibenden Blöcken ab. Testsoftware: nicht geprüft.',
    pl_PL:
      'Trzecia runda poprawek po zewnętrznym przeglądzie kodu. Strona wymiany ustala teraz opłatę za odbiór według własnego węzła użytkownika, a nie według tego, co zablokował dostawca: jeśli sieć wymaga więcej, różnica jest odejmowana od otrzymywanej kwoty, do 2 procent, a powyżej tego strona czeka. Przygotowuje odbiór, który nie wymaga dostawcy, zanim dostawca pozna sekret wymiany. Strona nie tworzy już ani nie odbiera wymiany bez kwoty. Węzeł, którego nie można zapytać, nie liczy się już jako odpowiedź „nie” przy sprawdzaniu coinbase, a wymiany czekają, gdy najnowszy blok ma czas z przyszłości. Formularz ratunkowy odrzuca odbiór, gdy zostały mniej niż 4 bloki. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Troisième série de corrections issues de la revue de code externe. La page de swap fixe désormais les frais de votre réclamation d'après votre propre nœud, et non d'après ce que le fournisseur a verrouillé : si le réseau demande plus, la différence est prise sur ce que vous recevez, jusqu'à 2 pour cent, et au-delà la page attend. Elle prépare une réclamation qui ne dépend pas du fournisseur avant que celui-ci n'apprenne le secret du swap. La page ne crée plus et ne réclame plus un swap sans montant. Un nœud qui ne peut pas être interrogé ne compte plus comme un non dans la vérification des coinbases, et les swaps attendent tant que le bloc le plus récent porte une heure future. Le formulaire de secours refuse une réclamation à moins de 4 blocs de la limite. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
