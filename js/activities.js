/**
 * Fetch activity data from strava.
 * @returns fetched activity data
 */
const fetchActivityData = async (powerDistributionInterval) => {
  try {
    // get activity data from strava
    const pathSegments = window.location.pathname.split('/');
    const activitiesIndex = pathSegments.indexOf('activities');
    const activityId = activitiesIndex !== -1 ? pathSegments[activitiesIndex + 1] : null;
    let fetchUrl = `https://www.strava.com/activities/${activityId}/streams?stream_types[]=time&stream_types[]=altitude&stream_types[]=distance`;
    if (powerDistributionInterval) {
      fetchUrl += '&stream_types[]=watts';
    }
    const response = await fetch(fetchUrl);
    const data = await response.json();
    // calculate data
    // total distance
    let totalDistance = 0;
    if (Array.isArray(data.distance)) {
      // the total distance is the last element of the array
      totalDistance = Math.round(data.distance[data.distance.length - 1] / 10) / 100;
    }
    // total ascent
    let totalAscent = 0;
    if (Array.isArray(data.altitude)) {
      const velocityTolerance = 2;
      // the total ascent is the sum of the difference between every two element (the seconds vs the the first)
      // only if the result is greates than zero
      totalAscent =
        Math.round(
          data.altitude.reduce((sum, value, index, array) => {
            if (index > 0) {
              const distanceChange = data.distance[index] - data.distance[index - 1];
              const timeChange = data.time[index] - data.time[index - 1];
              const elevationChange = value - array[index - 1];
              const velocity = (distanceChange / timeChange / 1000) * 3600;
              if (velocity > velocityTolerance && elevationChange > 0) {
                return sum + elevationChange;
              }
            }
            return sum;
          }, 0) * 100
        ) / 100;
    }
    // power distibution
    let powerDistribution = [];
    if (powerDistributionInterval && Array.isArray(data.watts)) {
      // initialize the powerDistribution array
      const max_value = Math.max(...data.watts);
      const num_intervals = Math.floor(max_value / powerDistributionInterval) + 1;
      powerDistribution = new Array(num_intervals).fill(0);
      // count the elements in each interval
      data.watts.forEach((watt, dateIndex) => {
        if (dateIndex > 0) {
          // ignore the first element
          const index = Math.floor(watt / powerDistributionInterval);
          if (index < num_intervals) {
            // ensure we don't exceed the array bounds
            // increase the power distribution by the time maintained in the interval
            powerDistribution[index] += data.time[dateIndex] - data.time[dateIndex - 1];
          }
        }
      });
    }
    // return data
    return { totalDistance, totalAscent, powerDistributionInterval, powerDistribution };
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
sgMainPanel.className = ' pagenav';
// creates the panel title
const sgMainPanelTitle = document.createElement('li');
sgMainPanelTitle.className = 'group';
// adds the title text
let newElement = document.createElement('a');
newElement.textContent = 'avartsGANZA';
sgMainPanelTitle.appendChild(newElement);
// adds the title to the panel
sgMainPanel.appendChild(sgMainPanelTitle);
// inserts the new ul element after pagenav
pagenav.parentNode.insertBefore(sgMainPanel, pagenav.nextSibling);

// STATS SECTION
// remove existing stats section
document.getElementById('sg-section-stats')?.remove();
// adds the  stats section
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
// add the Mas Index
const masIndexLi = document.createElement('li');
const masIndexStrongEl = document.createElement('strong');
masIndexStrongEl.id = 'masIndexEl';
masIndexStrongEl.textContent = '-';
const masIndexDivEl = document.createElement('div');
masIndexDivEl.className = 'label';
masIndexDivEl.textContent = 'Mas Index';
masIndexLi.appendChild(masIndexStrongEl);
masIndexLi.appendChild(masIndexDivEl);
sgSectionStats.appendChild(masIndexLi);

// GRAPH SECTION
// adds the chart panel
// retrieves the strava analysis charts element
const stackedChart = document.getElementById('heading');
// creates the new chart panel
const sgGraphPanel = document.createElement('div');
sgGraphPanel.id = 'sg-graphpanel';
sgGraphPanel.className = 'sg-graphpanel';
sgGraphPanel.setAttribute('hidden', 'true');
// remove old and create new canvas
document.getElementById('powerDistributionChart')?.remove();
const canvas = document.createElement('canvas');
canvas.id = 'powerDistributionChart';
// adds the chart container to the graph panel
sgGraphPanel.appendChild(canvas);
// inserts the new element after pagenav
stackedChart.parentElement.insertBefore(sgGraphPanel, stackedChart.nextSibling);
const ctx = document.getElementById('powerDistributionChart');
// get activity information
fetchActivityData(10).then((result) => {
  // calculate activity data
  // calculate Pozzi Index - totalAscentInMeters / totalDistanceInKm
  const pozziIndex = Math.round((result.totalAscent / result.totalDistance) * 100) / 100;
  document.getElementById('pozziIndexEl').textContent = pozziIndex;
  // calculate Mas Index - totalAscentInMeters / totalDistanceInKm
  const masIndex = Math.round((((result.totalAscent / result.totalDistance) * 2) / 30) * 1000) / 1000;
  document.getElementById('masIndexEl').textContent = masIndex;
  // prepare power distribution chart
  if (result.powerDistribution.length > 0) {
    console.log('OK');
    const powerDistributionData = result.powerDistribution.map((value, index) => (index == 0 ? 0 : value));
    const powerDistributionLabel = powerDistributionData.map((value, index) => index * result.powerDistributionInterval);
    document.getElementById('sg-graphpanel').removeAttribute('hidden');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: powerDistributionLabel,
        datasets: [
          {
            label: `Power Distribution ${result.powerDistributionInterval}W Interval`,
            backgroundColor: 'rgba(80, 0, 80, 0.75)',
            data: powerDistributionData,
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
  }
});
