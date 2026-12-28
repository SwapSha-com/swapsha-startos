import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:52',
  releaseNotes: {
    en_US:
      'A payment that comes straight from a mined block is refused: such coins cannot be spent until they mature. A refund of an address that was paid twice works with the help of SwapSha again. The images SwapSha is built from are pinned. Test software: not audited.',
    es_ES:
      'Se rechaza un pago que viene directamente de un bloque minado: esas monedas no se pueden gastar hasta que maduran. El reembolso de una dirección pagada dos veces vuelve a funcionar con la ayuda de SwapSha. Las imágenes con las que se construye SwapSha están fijadas. Software de prueba: no ha sido auditado.',
    de_DE:
      'Eine Zahlung direkt aus einem geschürften Block wird abgelehnt: Solche Coins lassen sich erst ausgeben, wenn sie gereift sind. Die Erstattung einer zweimal bezahlten Adresse klappt wieder mit Hilfe von SwapSha. Die Images, aus denen SwapSha gebaut wird, sind festgelegt. Testsoftware: nicht geprüft.',
    pl_PL:
      'Płatność pochodząca wprost z wykopanego bloku jest odrzucana: takich monet nie można wydać, dopóki nie dojrzeją. Zwrot z adresu opłaconego dwa razy znów działa z pomocą SwapSha. Obrazy, z których budowany jest SwapSha, są przypięte do konkretnych wersji. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Un paiement qui vient directement d'un bloc miné est refusé : ces pièces ne peuvent pas être dépensées avant d'être arrivées à maturité. Le remboursement d'une adresse payée deux fois fonctionne de nouveau avec l'aide de SwapSha. Les images à partir desquelles SwapSha est construit sont figées. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
