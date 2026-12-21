chrome.action.onClicked.addListener(async () => {
 try {await chrome.tabs.create({url:chrome.runtime.getURL('index.html')})}
 catch(error){console.error('无法打开 FlowFolder',error.message)}
});
