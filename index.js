

const addBtn = document.getElementById("add-btn");
const searchInput = document.getElementById("search-input");
const movieEl = document.getElementById("movie-container");


let favFilm =JSON.parse(localStorage.getItem("myWatchlist")) || [];

 addBtn.addEventListener("click", async function () {
  const movieName = searchInput.value;

try{
  const res = await fetch(
    `https://www.omdbapi.com/?s=${movieName}&apikey=7f96a4cb`,
  );
  const data = await res.json();
  if (data.Search) {
    console.log(data.Search)
    // 2-qadam: Har bir filmning imdbID si orqali to'liq ma'lumotini olish
    const fullMovies = await Promise.all(
      data.Search.map(async (movie) => {
        const detailRes = await fetch(
          `https://www.omdbapi.com/?i=${movie.imdbID}&apikey=7f96a4cb`,
        );
       
        return await detailRes.json();
        
      }),
    );

    // 3-qadam: Ekranga chiqarish
    movieEl.innerHTML = fullMovies

    
      .map(
        (item) => `
        <div class="movies" data-imdb="${item.imdbID}">
          <img class="movie-img" src="${item.Poster}" alt="${item.Title}" />

          <div class="info-container">
          <p class="raiting-value-img">
            <img class="raiting-img" src="images/star.png" /> ${item.imdbRating} IMDb
          </p>
          <strong class="title-film-name">${item.Title}</strong>
          <p class="about-film">${item.Plot}  </p>
          <button class="read-more-btn">Read More</button>
          <p class="year-text">${item.Year} &bull; ${item.Type}</p>
        
          </div>
            <button class="add-to-watchlist" data-imdb="${item.imdbID}">
            <img src="images/tag.png" />Watchlist
          </button>
        </div>`,
      )
      .join("");
  } else {
    movieEl.innerHTML = `<p class="alerts">This Film Comming soon!!</p>`;
  }


}catch(err){
  console.error("Has a problem with API key")

}

});



document.addEventListener('click',async function(e){



  try{

 const addBtn= e.target.closest('.add-to-watchlist')

  if(!addBtn) return;

  if(addBtn){
   const dataIMdb =await addBtn.dataset.imdb
 const res=await  fetch(`https://www.omdbapi.com/?i=${dataIMdb}&apikey=7f96a4cb`)
 if(!res.ok){
  throw Error("Movies are not available in this API key")
 }
  const data = await res.json()
      const isAlreadySaved =favFilm.some(data=>data.imdbID===dataIMdb)

   if(!isAlreadySaved){

    favFilm.push(data)

   localStorage.setItem("myWatchlist", JSON.stringify(favFilm));
            
            console.log("Saqlandi:", favFilm);
   }
   const oldEl = addBtn.innerHTML
       addBtn.textContent ="Added"
      
   
  setTimeout(() => {
   addBtn.innerHTML=oldEl
   
  }, 1000);

  }
    
  }catch(err){
    console.log("Has a Problem with API key")

  }
 
   
})


document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("read-more-btn")) return;

  const plot = e.target.previousElementSibling;
  const isExpanded = plot.classList.toggle("expanded");
  e.target.textContent = isExpanded ? "Show less" : "Read more";
});