import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:20',
  releaseNotes: {
    en_US:
      'The rate now follows a market price. SwapSha asks xbt.live twice a minute, through Tor only, for the price of both coins and sets the rate from it, so that a swap exchanges equal value. The rate can no longer be set by hand: Set Rate and Fees became Set Fees. A price received within a minute is fresh; if requests fail, the last good price stays in use until it is five minutes old, and after that new swaps wait until a price arrives, while swaps already made carry on. The new Market rate health check shows the rate, where it comes from and how old it is, and the swap page shows the rate with a credit to xbt.live. Tor has to be installed and running. Test software: not audited.',
    es_ES:
      'El tipo sigue ahora un precio de mercado. SwapSha pregunta a xbt.live dos veces por minuto, solo a través de Tor, el precio de las dos monedas y fija el tipo a partir de él, para que un swap intercambie el mismo valor. El tipo ya no se puede fijar a mano: Set Rate and Fees pasó a ser Set Fees. Un precio recibido en el último minuto es reciente; si las consultas fallan, el último precio válido sigue en uso hasta que tenga cinco minutos, y después los swaps nuevos esperan hasta que llegue un precio, mientras los swaps ya hechos siguen su curso. La nueva comprobación Market rate muestra el tipo, de dónde viene y su antigüedad, y la página de swaps muestra el tipo citando a xbt.live. Tor tiene que estar instalado y en marcha. Software de prueba: no ha sido auditado.',
    de_DE:
      'Der Kurs folgt jetzt einem Marktpreis. SwapSha fragt xbt.live zweimal pro Minute, nur über Tor, nach dem Preis beider Coins und setzt daraus den Kurs, damit ein Swap gleichen Wert tauscht. Der Kurs lässt sich nicht mehr von Hand setzen: Aus Set Rate and Fees wurde Set Fees. Ein Preis, der innerhalb einer Minute eingegangen ist, gilt als frisch; schlagen Abfragen fehl, bleibt der letzte gute Preis in Gebrauch, bis er fünf Minuten alt ist, danach warten neue Swaps, bis ein Preis eintrifft, während bereits erstellte Swaps weiterlaufen. Die neue Prüfung Market rate zeigt den Kurs, woher er stammt und wie alt er ist, und die Swap-Seite zeigt den Kurs mit Quellenangabe xbt.live. Tor muss installiert sein und laufen. Testsoftware: nicht geprüft.',
    pl_PL:
      'Kurs podąża teraz za ceną rynkową. SwapSha pyta xbt.live dwa razy na minutę, wyłącznie przez Tor, o cenę obu monet i na tej podstawie ustawia kurs, tak aby swap wymieniał równą wartość. Kursu nie da się już ustawić ręcznie: Set Rate and Fees stało się Set Fees. Cena otrzymana w ciągu ostatniej minuty jest świeża; gdy zapytania się nie udają, ostatnia dobra cena pozostaje w użyciu, dopóki nie będzie miała pięciu minut, a potem nowe swapy czekają na cenę, podczas gdy swapy już utworzone toczą się dalej. Nowa kontrola Market rate pokazuje kurs, skąd pochodzi i ile ma czasu, a strona swapów pokazuje kurs ze wskazaniem źródła xbt.live. Tor musi być zainstalowany i uruchomiony. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Le taux suit désormais un prix de marché. SwapSha demande à xbt.live deux fois par minute, uniquement via Tor, le prix des deux monnaies et en tire le taux, afin qu'un swap échange une valeur égale. Le taux ne peut plus être fixé à la main : Set Rate and Fees est devenu Set Fees. Un prix reçu depuis moins d'une minute est récent ; si les requêtes échouent, le dernier bon prix reste utilisé jusqu'à ce qu'il ait cinq minutes, puis les nouveaux swaps attendent l'arrivée d'un prix, tandis que les swaps déjà créés se poursuivent. Le nouveau contrôle Market rate montre le taux, sa provenance et son âge, et la page de swap affiche le taux en citant xbt.live. Tor doit être installé et en marche. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
