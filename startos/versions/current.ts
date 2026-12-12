import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:14',
  releaseNotes: {
    en_US:
      'A swap cut off by a restart no longer waits for its timeout: when SwapSha starts and finds a swap that was paid and confirmed but that it never locked, it refuses the swap so the user can refund right away (D65). Before refusing, it looks in its own wallet for a lockup it may already have sent for that swap, and records it if there is one. Test software: not audited.',
    es_ES:
      'Un swap interrumpido por un reinicio ya no espera a su tiempo límite: cuando SwapSha arranca y encuentra un swap pagado y confirmado para el que nunca bloqueó, lo rechaza para que el usuario pueda reembolsar de inmediato (D65). Antes de rechazarlo, busca en su propio monedero un bloqueo que quizá ya había enviado para ese swap, y lo registra si existe. Software de prueba: no ha sido auditado.',
    de_DE:
      'Ein durch einen Neustart unterbrochener Swap wartet nicht mehr auf seinen Timeout: Wenn SwapSha startet und einen bezahlten und bestätigten Swap findet, für den es nie gesperrt hat, lehnt es ihn ab, damit der Nutzer sofort rückerstatten kann (D65). Vor dem Ablehnen sucht es in der eigenen Wallet nach einem Lockup, das es für diesen Swap vielleicht schon gesendet hatte, und trägt es ein, falls es eines gibt. Testsoftware: nicht geprüft.',
    pl_PL:
      'Swap przerwany przez restart nie czeka już na swój limit czasu: gdy SwapSha startuje i znajduje swap opłacony i potwierdzony, dla którego nigdy nie założył blokady, odrzuca go, aby użytkownik mógł od razu odzyskać środki (D65). Przed odrzuceniem szuka we własnym portfelu blokady, którą mógł już wysłać dla tego swapu, i zapisuje ją, jeśli istnieje. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Un swap interrompu par un redémarrage n'attend plus son délai : quand SwapSha démarre et trouve un swap payé et confirmé pour lequel il n'a jamais verrouillé, il le refuse pour que l'utilisateur puisse se faire rembourser tout de suite (D65). Avant de refuser, il cherche dans son propre portefeuille un verrouillage qu'il aurait déjà envoyé pour ce swap, et l'enregistre s'il existe. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
