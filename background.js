// This is the background service worker.

// IMPORTANT: You will need to replace this with your own ID.
const ETSY_AFFILIATE_ID = 'YOUR_ETSY_AFFILIATE_ID'; 

// Listen for messages from the content script.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "PRODUCT_FOUND") {
    const productTitle = message.title;
    
    // Construct the Etsy search URL with your affiliate ID.
    const etsySearchUrl = `https://www.etsy.com/search?q=${encodeURIComponent(productTitle)}`;
    const affiliateUrl = `https://www.awin1.com/cread.php?awinmid=6220&awinaffid=${ETSY_AFFILIATE_ID}&ued=${encodeURIComponent(etsySearchUrl)}`;
    
    // Save the URL to chrome.storage.local so the popup can access it.
    // We also save the original title for display purposes.
    chrome.storage.local.set({ 
        productTitle: productTitle,
        affiliateLink: affiliateUrl 
    });
    
    // Optional: You can show a visual indicator on the extension icon.
    chrome.action.setBadgeText({ text: '!' });
    chrome.action.setBadgeBackgroundColor({ color: '#4688F1' });
  }
});

// Clear the badge when the user navigates away from the page
chrome.tabs.onActivated.addListener(() => {
    chrome.action.setBadgeText({ text: '' });
});