// aggiune la voce al menu
// recupera l'elemento pagenav ufficiale di strava
const pagenav = document.getElementById('pagenav');
// crea il nuovo pannello di stravaganza
const sgMainPanel = document.createElement('ul');
sgMainPanel.id = 'sg-mainpanel';
sgMainPanel.className = 'stravaganza pagenav';
// crea il titolo del pannello
const sgMainPanelTitle = document.createElement('li');
sgMainPanelTitle.className = 'group';
// aggiunge il testo del titolo
let newElement = document.createElement('a');
newElement.textContent = 'StravaGANZA';
sgMainPanelTitle.appendChild(newElement);
// aggiunge il titolo al pannello
sgMainPanel.appendChild(sgMainPanelTitle);
// inserisce il nuovo elemento ul dopo pagenav
pagenav.parentNode.insertBefore(sgMainPanel, pagenav.nextSibling);

// aggiunge il pannello dei grafici
// recupera l'elemento dei grafici di analisi di strava
const stackedChart = document.getElementById('stacked-chart');
// crea il nuovo pannello dei grafici
const sgGraphPanel = document.createElement('div');
sgGraphPanel.id = 'sg-graphpanel';

const canvas = document.createElement('canvas');
canvas.id = 'myChart';

// Add the chart container to the graph panel
sgGraphPanel.appendChild(canvas);

// inserisce il nuovo elementodopo pagenav
stackedChart.parentElement.insertBefore(sgGraphPanel, stackedChart.nextSibling);

const ctx = document.getElementById('myChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [
      {
        label: '# of Votes',
        data: [12, 19, 3, 5, 2, 3],
        borderWidth: 1,
      },
    ],
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});
