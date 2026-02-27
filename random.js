let jokeTextele = document.getElementById('jokeText');
let jokeBtnele = document.getElementById('jokeBtn');

function getjoke() {
    fetch('https://apis.ccbp.in/jokes/random')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            jokeTextele.textContent = data.value;
        })
        .catch(function(error) {
            jokeTextele.textContent = 'Sorry, something went wrong.';
        });
}

jokeBtnele.addEventListener('click', getjoke);