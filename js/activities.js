// adds the item to the menu
// retrieves the official strava pagenav element
const pagenav = document.getElementById('pagenav');
// creates the new stravaganza panel
const sgMainPanel = document.createElement('ul');
sgMainPanel.id = 'sg-mainpanel';
sgMainPanel.className = 'stravaganza pagenav';
// creates the panel title
const sgMainPanelTitle = document.createElement('li');
sgMainPanelTitle.className = 'group';
// adds the title text
let newElement = document.createElement('a');
newElement.textContent = 'StravaGANZA';
sgMainPanelTitle.appendChild(newElement);
// adds the title to the panel
sgMainPanel.appendChild(sgMainPanelTitle);
// inserts the new ul element after pagenav
pagenav.parentNode.insertBefore(sgMainPanel, pagenav.nextSibling);

// adds the chart panel
// retrieves the strava analysis charts element
const stackedChart = document.getElementById('stacked-chart');
// creates the new chart panel
const sgGraphPanel = document.createElement('div');
sgGraphPanel.id = 'sg-graphpanel';

const canvas = document.createElement('canvas');
canvas.id = 'myChart';

// adds the chart container to the graph panel
sgGraphPanel.appendChild(canvas);

// inserts the new element after pagenav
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
