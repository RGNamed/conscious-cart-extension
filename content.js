// This script runs on the Amazon product page.

function getProductTitle() {
  // Amazon's product title is usually in an h1 element with the id 'productTitle'.
  const titleElement = document.querySelector('h1#productTitle');
  if (titleElement) {
    // We clean up the text content to remove extra whitespace.
    return titleElement.innerText.trim();
  }
  return null;
}

const productTitle = getProductTitle();

if (productTitle) {
  // Send the product title to the background script using the chrome.runtime API.
  chrome.runtime.sendMessage({ type: "PRODUCT_FOUND", title: productTitle });
}