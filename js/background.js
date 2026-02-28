// this script will be run as a service worker
// it gets activated when the user clicks on the extension
chrome.action.onClicked.addListener(() => {
  // when the extension icon is clicked, app name is shown in the console
  console.log('avartsGANZA!!');
});
