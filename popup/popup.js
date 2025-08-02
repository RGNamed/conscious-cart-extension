document.addEventListener('DOMContentLoaded', () => {
    const resultsDiv = document.getElementById('results');
    const productTitleEl = document.getElementById('product-title');

    // Get the saved data from chrome.storage
    chrome.storage.local.get(['productTitle', 'affiliateLink'], (data) => {
        if (data.affiliateLink && data.productTitle) {
            productTitleEl.textContent = `Original: "${data.productTitle}"`;
            
            // Clear the loading message
            resultsDiv.innerHTML = ''; 

            // Create the button
            const link = document.createElement('a');
            link.href = data.affiliateLink;
            link.textContent = 'Search on Etsy';
            link.target = '_blank'; // Open in a new tab
            link.classList.add('etsy-button');
            
            resultsDiv.appendChild(link);
        } else {
            productTitleEl.textContent = "We couldn't find a product on this page.";
            resultsDiv.innerHTML = '<p class="loading">Try navigating to an Amazon product page first!</p>';
        }
    });
});