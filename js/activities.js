// ottiene l'elemento pagenav ufficiale di strava
const pagenav = document.getElementById("pagenav");
// crea il nuovo pannello di stravaganza
const sgMainPanel = document.createElement("ul");
sgMainPanel.id = "stravaganza-mainpanel";
sgMainPanel.className = "stravaganza pagenav";
// crea il titolo del pannello
const sgMainPanelTitle = document.createElement("li");
sgMainPanelTitle.className = "group";
const newElement = document.createElement("a");
newElement.textContent = "StravaGANZA";
sgMainPanelTitle.appendChild(newElement);
// aggiunge il titolo al pannello
sgMainPanel.appendChild(sgMainPanelTitle);
// inserisce il nuovo elemento ul dopo pagenav
pagenav.parentNode.insertBefore(sgMainPanel, pagenav.nextSibling);
