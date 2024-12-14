// this script will be run in the background
// it gets activated when the user clicks on the extension
chrome.browserAction.onClicked.addListener(() => {
  // when the extension icon is clicked, "Hello World!" is shown in the console
  console.log('StravaGANZA!!');
});
