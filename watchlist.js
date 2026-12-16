const favoriteFilm =document.getElementById('movie-container-favorite')


let favFilm =JSON.parse(localStorage.getItem("myWatchlist")) || [];

async function renderFilm(){


    try{

 if(favFilm.length===0){
  return  favoriteFilm.innerHTML =`<p class="alerts">You did nod save this film!</p>`
    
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


    }catch(err){
        console.error("Has a some problem in this renderFilm function")
    }



 

}

document.addEventListener("click", async function(event) {

try{
    if (event.target.classList.contains("add-to-watchlist")) {
        const movieId = event.target.dataset.id;

        // Bosilgan filmdan boshqa hamma filmlarni qoldiramiz (ya'ni shu filmni o'chiramiz)
        favFilm = favFilm.filter(movie => movie.imdbID !== movieId);

        // Yangilangan ro'yxatni localStorage ga qayta yozamiz
        localStorage.setItem("myWatchlist", JSON.stringify(favFilm));

        // Ekranni yangilaymiz
        renderFilm();
    }

}catch(err){
    console.log("Has a problem Event key below renderFilm function")

}



});




renderFilm();