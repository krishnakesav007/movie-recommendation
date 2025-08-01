document.getElementById('recommend-btn').addEventListener('click', function() {
    const movieTitle = document.getElementById('movie-input').value;
    const recommendationOutput = document.getElementById('recommendation-output');

    if (movieTitle.trim() === '') {
        recommendationOutput.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Please enter a movie title.</p>';
        return;
    }

    // You can add a loading state here if you want
    recommendationOutput.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Getting recommendations...</p>';

    // The URL has been updated to the full server address
    fetch('http://127.0.0.1:5000/recommend', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ movie: movieTitle }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            recommendationOutput.innerHTML = `<p style="text-align: center; grid-column: 1 / -1;">${data.error}</p>`;
        } else {
            recommendationOutput.innerHTML = ''; // Clear the loading message
            data.recommendations.forEach(movie => {
                const movieCard = `
                    <div class="movie-recommendation">
                        <div class="poster">
                            Poster
                        </div>
                        <div class="title">${movie}</div>
                    </div>
                `;
                recommendationOutput.innerHTML += movieCard;
            });
        }
    })
    .catch((error) => {
        console.error('Error:', error);
        recommendationOutput.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Something went wrong. Please try again.</p>';
    });
});