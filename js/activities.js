// STRVA-GANZA MENU
// remove existing menu
document.getElementById('sg-mainpanel')?.remove();
// adds the stravaganza item to the menu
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

// STATS SECTION
// remove existing stats section
document.getElementById('sg-section-stats')?.remove();
// adds the stravaganza stats section
const sectionMoreStatsParent = document.querySelector('.section.more-stats').parentElement;
const sgSectionStats = document.createElement('ul');
sgSectionStats.id = 'sg-section-stats';
sgSectionStats.className = 'inline-stats section secondary-stats sg-stats';
sectionMoreStatsParent.insertBefore(sgSectionStats, sectionMoreStatsParent.querySelector('.section.more-stats'));
// add the Pozzi Index
const powerLi = document.createElement('li');
const powerStrongEl = document.createElement('strong');
powerStrongEl.textContent = '2.98';
const powerDivEl = document.createElement('div');
powerDivEl.className = 'label';
powerDivEl.textContent = 'Pozzi Index';
powerLi.appendChild(powerStrongEl);
powerLi.appendChild(powerDivEl);
sgSectionStats.appendChild(powerLi);


// adds the chart panel
/*
// retrieves the strava analysis charts element
const stackedChart = document.getElementById('similar-activities-teaser');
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
*/