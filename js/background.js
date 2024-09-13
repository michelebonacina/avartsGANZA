// questo script verrà eseguito in background
// viene attivato quando l'utente clicca sull'estensione
chrome.browserAction.onClicked.addListener(() => {
  // quando viene cliccata l'icona dell'estensione, viene mostrato "Hello World!" nella console
  console.log("StravaGANZA!!");
});
