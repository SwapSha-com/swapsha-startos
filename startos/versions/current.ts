import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:54',
  releaseNotes: {
    en_US:
      'A refund of the user that also pays the wallet of SwapSha is no longer taken for a claim of SwapSha: the swap is marked as failed, as it should be. Check Restored Backup lists your withdrawals apart from the payments of lost swaps. Test software: not audited.',
    es_ES:
      'Un reembolso del usuario que también paga al monedero de SwapSha ya no se toma por un cobro de SwapSha: el swap se marca como fallido, como debe ser. Comprobar copia restaurada muestra tus retiradas aparte de los pagos de swaps perdidos. Software de prueba: no ha sido auditado.',
    de_DE:
      'Eine Rückerstattung des Nutzers, die auch an die Wallet von SwapSha zahlt, gilt nicht mehr als Einlösung von SwapSha: Der Swap wird richtig als fehlgeschlagen markiert. Wiederhergestelltes Backup prüfen listet Ihre Auszahlungen getrennt von den Zahlungen verlorener Swaps auf. Testsoftware: nicht geprüft.',
    pl_PL:
      'Zwrot użytkownika, który płaci też do portfela SwapSha, nie jest już brany za odbiór środków przez SwapSha: swap jest oznaczany jako nieudany, tak jak powinien. Sprawdzenie przywróconej kopii pokazuje Twoje wypłaty osobno od płatności utraconych swapów. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Un remboursement de l'utilisateur qui paie aussi le portefeuille de SwapSha n'est plus pris pour un encaissement de SwapSha : le swap est marqué comme échoué, comme il se doit. Vérifier la sauvegarde restaurée liste vos retraits à part des paiements de swaps perdus. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
