/**
 * Fetch activity data from strava.
 * @returns fetched activity data
 */
const fetchActivityData = async () => {
  try {
    // get activity data from strava
    const activityId = window.location.pathname.split('/').pop(); // Retrieve the last segment of the URL
    const response = await fetch(`https://www.strava.com/activities/${activityId}/streams?stream_types[]=altitude&stream_types[]=distance`);
    const data = await response.json();
    // calculate data
    let totalDistance = 0;
    let totalAscent = 0;
    if (Array.isArray(data.distance)) {
      // the total distance is the last element of the array
      totalDistance = Math.round(data.distance[data.distance.length - 1] / 10) / 100;
    }
    if (Array.isArray(data.altitude)) {
      // the total ascent is the sum of the difference between every two element (the seconds vs the the first)
      // only if the result is greates than zero
      totalAscent =
        Math.round(
          data.altitude.reduce((sum, value, index, array) => {
            if (index > 0) {
              // calculate the differente
              const difference = value - array[index - 1];
              // sum the difference to total only if greater than zero
              return sum + (difference > 0 ? difference : 0);
            }
            return sum;
          }, 0) * 100
        ) / 100;
    }
    // return data
    return { totalDistance, totalAscent };
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}; // fetchActivityData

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
const pozziIndexLi = document.createElement('li');
const pozziIndexStrongEl = document.createElement('strong');
pozziIndexStrongEl.id = 'pozziIndexEl';
pozziIndexStrongEl.textContent = '-';
const pozziIndexDivEl = document.createElement('div');
pozziIndexDivEl.className = 'label';
pozziIndexDivEl.textContent = 'Pozzi Index';
pozziIndexLi.appendChild(pozziIndexStrongEl);
pozziIndexLi.appendChild(pozziIndexDivEl);
sgSectionStats.appendChild(pozziIndexLi);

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

// calculate activity data
// get activity information
fetchActivityData().then((result) => {
  console.log(result);
  // calculate Pozzi Index - totalAscentInMeters / totalDistanceInKm
  const pozziIndex = Math.round((result.totalAscent / result.totalDistance) * 100) / 100;
  document.getElementById('pozziIndexEl').textContent = pozziIndex;
});
