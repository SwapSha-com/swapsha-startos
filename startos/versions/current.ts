import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:26',
  releaseNotes: {
    en_US:
      'The rescue form learned from its first claim on mainnet. It warns when few blocks are left before the provider can take its coins back, starts a claim at a faster fee rate, explains in plain words when a node turns a transaction down, and offers a second send for the same coins only as a raise of the fee. Test software: not audited.',
    es_ES:
      'El formulario de rescate aprendió de su primer cobro en la red principal. Avisa cuando quedan pocos bloques antes de que el proveedor pueda recuperar sus monedas, empieza un cobro con una comisión más rápida, explica con palabras sencillas cuando un nodo rechaza una transacción y solo ofrece un segundo envío de las mismas monedas como aumento de la comisión. Software de prueba: no ha sido auditado.',
    de_DE:
      'Das Rettungsformular hat aus seinem ersten Claim im Mainnet gelernt. Es warnt, wenn nur noch wenige Blöcke bleiben, bevor der Anbieter seine Coins zurückholen kann, beginnt einen Claim mit einer schnelleren Gebührenrate, erklärt in einfachen Worten, wenn ein Node eine Transaktion ablehnt, und bietet ein zweites Senden für dieselben Coins nur als Gebührenerhöhung an. Testsoftware: nicht geprüft.',
    pl_PL:
      'Formularz ratunkowy wyciągnął wnioski z pierwszego odbioru środków w sieci głównej. Ostrzega, gdy zostało niewiele bloków, zanim dostawca będzie mógł odzyskać swoje monety, zaczyna odbiór od szybszej stawki opłaty, prostymi słowami wyjaśnia, gdy węzeł odrzuca transakcję, i proponuje drugie wysłanie dla tych samych monet tylko jako podniesienie opłaty. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      'Le formulaire de secours a tiré les leçons de sa première réclamation sur le réseau principal. Il avertit quand il reste peu de blocs avant que le fournisseur puisse reprendre ses pièces, commence une réclamation avec des frais plus rapides, explique simplement pourquoi un nœud refuse une transaction, et ne propose un second envoi pour les mêmes pièces que pour augmenter les frais. Logiciel de test : non audité.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
