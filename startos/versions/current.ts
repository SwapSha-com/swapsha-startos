import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.13.0:48',
  releaseNotes: {
    en_US:
      "Review finding G: the coins SwapSha has locked and users have not claimed yet may not pass the operator's largest swap, so a new swap may be asked to wait a few minutes; right before locking, SwapSha checks again that the user's time limit outlasts its own; the alerts health check names an unclaimed lockup on a chain that has stopped making blocks. On the Create Swap form: a camera button in the address box replaces the Scan QR Code button, and the camera picture now shows on an iPhone; the main button asks for the address while the box is empty; the SwapSha mark is the button that swaps the two coins. Test software: not audited.",
    es_ES:
      'Hallazgo G de la revisión: las monedas que SwapSha ha bloqueado y que los usuarios aún no han cobrado no pueden superar el mayor intercambio del operador, así que un intercambio nuevo puede tener que esperar unos minutos; justo antes de bloquear, SwapSha comprueba de nuevo que el plazo del usuario dura más que el suyo; la comprobación de alertas señala un bloqueo sin cobrar en una cadena que ha dejado de producir bloques. En el formulario de intercambio: un botón de cámara en la casilla de dirección sustituye al botón de escanear QR, y la imagen de la cámara ya se ve en un iPhone; el botón principal pide la dirección mientras la casilla está vacía; el logotipo de SwapSha es el botón que intercambia las dos monedas. Software de prueba: no ha sido auditado.',
    de_DE:
      'Befund G der Prüfung: Die Coins, die SwapSha gesperrt hat und die Nutzer noch nicht geclaimt haben, dürfen den größten Swap des Betreibers nicht übersteigen, daher muss ein neuer Swap eventuell einige Minuten warten; direkt vor dem Sperren prüft SwapSha erneut, dass die Frist des Nutzers länger dauert als die eigene; die Alarm-Prüfung nennt einen nicht geclaimten Lockup auf einer Chain, die keine Blöcke mehr erzeugt. Im Swap-Formular: Eine Kamera-Schaltfläche im Adressfeld ersetzt die Schaltfläche zum QR-Scannen, und das Kamerabild ist jetzt auf einem iPhone zu sehen; die Hauptschaltfläche fragt nach der Adresse, solange das Feld leer ist; das SwapSha-Zeichen ist die Schaltfläche, die die beiden Coins tauscht. Testsoftware: nicht geprüft.',
    pl_PL:
      'Ustalenie G z przeglądu: monety zablokowane przez SwapSha i jeszcze nieodebrane przez użytkowników nie mogą przekroczyć największej wymiany operatora, więc nowa wymiana może musieć poczekać kilka minut; tuż przed blokadą SwapSha ponownie sprawdza, że termin użytkownika trwa dłużej niż jego własny; kontrola alertów wskazuje nieodebraną blokadę na łańcuchu, który przestał tworzyć bloki. W formularzu wymiany: przycisk aparatu w polu adresu zastępuje przycisk skanowania kodu QR, a obraz z aparatu jest teraz widoczny na iPhonie; główny przycisk prosi o adres, dopóki pole jest puste; znak SwapSha jest przyciskiem zamieniającym obie monety. Oprogramowanie testowe: nie przeszło audytu.',
    fr_FR:
      "Constat G de la revue : les pièces que SwapSha a verrouillées et que les utilisateurs n'ont pas encore réclamées ne peuvent pas dépasser le plus grand swap de l'opérateur, un nouveau swap peut donc devoir attendre quelques minutes ; juste avant de verrouiller, SwapSha vérifie à nouveau que le délai de l'utilisateur dure plus longtemps que le sien ; la vérification des alertes signale un verrouillage non réclamé sur une chaîne qui ne produit plus de blocs. Sur le formulaire de swap : un bouton caméra dans le champ d'adresse remplace le bouton de scan QR, et l'image de la caméra s'affiche désormais sur un iPhone ; le bouton principal demande l'adresse tant que le champ est vide ; le logo SwapSha est le bouton qui échange les deux pièces. Logiciel de test : non audité.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
