const numberInput = document.getElementById('numberInput');
const searchButton = document.getElementById('searchButton');
const resultDiv = document.getElementById('result');
const visualizationDiv = document.getElementById('visualization');

let piDigits = '';

// Fetch the digits of Pi from the local file
fetch('10m.txt')
    .then(response => response.text())
    .then(text => {
        piDigits = text;
        searchButton.disabled = false;
        searchButton.textContent = 'Search';
    })
    .catch(error => {
        console.error('Error fetching Pi digits:', error);
        resultDiv.textContent = 'Could not load the digits of Pi. Please make sure 10m.txt is in the same directory.';
    });

searchButton.disabled = true;
searchButton.textContent = 'Loading Pi...';

searchButton.addEventListener('click', () => {
    const searchTerm = numberInput.value;
    if (!searchTerm) {
        resultDiv.textContent = 'Please enter a number to search.';
        return;
    }

    const index = piDigits.indexOf(searchTerm);

    if (index !== -1) {
        resultDiv.innerHTML = `Found "<span class="highlight">${searchTerm}</span>" at position ${index + 1}.`;

        // Visualization
        const startIndex = Math.max(0, index - 20);
        const endIndex = Math.min(piDigits.length, index + searchTerm.length + 20);
        const surroundingDigits = piDigits.substring(startIndex, endIndex);
        const highlightedDigits = surroundingDigits.replace(searchTerm, `<span class="highlight">${searchTerm}</span>`);
        visualizationDiv.innerHTML = `...${highlightedDigits}...`;

    } else {
        resultDiv.textContent = `Could not find "${searchTerm}" in the first 10 million digits of Pi.`;
        visualizationDiv.innerHTML = '';
    }
});
