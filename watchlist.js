const favoriteFilm =document.getElementById('movie-container-favorite')


let favFilm =JSON.parse(localStorage.getItem("myWatchlist")) || [];

function renderFilm(){

  if(favFilm.length===0){
  return  favoriteFilm.textContent = `<p>Don't have any film there</p>`;
    
  }

favoriteFilm.innerHTML = favFilm.map(movie => `
        <div class="movies">
            <img class="movie-img" src="${movie.Poster}" alt="${movie.Title}">
            <div class="info-container">
             <p class="raiting-value-img">⭐ ${movie.imdbRating}</p>
            <h3 class=" title-film-name">${movie.Title}</h3>
           
            <p class="about-film">${movie.Plot}</p>
            <button class="add-to-watchlist" data-id="${movie.imdbID}">Remove</button>
            </div>
        </div>
    `).join("");

}

document.addEventListener("click", function(event) {
    if (event.target.classList.contains("remove-btn")) {
        const movieId = event.target.dataset.id;

        // Bosilgan filmdan boshqa hamma filmlarni qoldiramiz (ya'ni shu filmni o'chiramiz)
        watchlist = watchlist.filter(movie => movie.imdbID !== movieId);

        // Yangilangan ro'yxatni localStorage ga qayta yozamiz
        localStorage.setItem("myWatchlist", JSON.stringify(watchlist));

        // Ekranni yangilaymiz
        renderWatchlist();
    }
});

renderFilm();