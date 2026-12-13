/* const addBtn = document.getElementById("add-btn");
const movieEl = document.getElementById("movie-container");

addBtn.addEventListener("click", async function () {
  const res = await fetch(
    "https://www.omdbapi.com/?i=tt3896198&apikey=7f96a4cb"
  );
  const data = await res.json();

  movieEl.innerHTML += `<div><img src="${data.Poster}" alt="${data.Title}" /></div>`;
}); */
const addBtn = document.getElementById("add-btn");
const searchInput = document.getElementById("search-input");
const movieEl = document.getElementById("movie-container");

/* addBtn.addEventListener("click", async function () {
  const movieName = searchInput.value; // Foydalanuvchi yozgan film nomi

  const res = await fetch(
    `https://www.omdbapi.com/?s=batman&apikey=7f96a4cb`
  );
  const data = await res.json();
console.log(data)
  if (data.Search) {
    movieEl.innerHTML = data.Search.map(
      (item) => `
      <div class="movies">
      <img class="movie-img" src="${item.Poster}" alt="${item.Title}" />
    <p class="raiting-value-img"><img class="raiting-img" src="images/star.png"/>${item.Ratings}</p>
      <strong class="title-film-name">${item.Title}</strong>
      <p>${item.Plot}</p>
  <p class="year-text">${item.Year} &bull; ${item.Type}</p class="year-text">
      <button class="add-to-watchlist"><img src="images/tag.png"/> watchlist</button>
      </div>`
    ).join("");
  } else {
    movieEl.innerHTML = `<p>Film topilmadi</p>`;
  }
}); */ addBtn.addEventListener("click", async function () {
  const movieName = searchInput.value;

  // 1-qadam: Filmlar ro'yxatini olish
  const res = await fetch(
    `https://www.omdbapi.com/?s=${movieName}&apikey=7f96a4cb`,
  );
  const data = await res.json();

  if (data.Search) {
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
        <div class="movies">
          <img class="movie-img" src="${item.Poster}" alt="${item.Title}" />

          <div class="info-container">
          <p class="raiting-value-img">
            <img class="raiting-img" src="images/star.png" /> ${item.imdbRating} IMDb
          </p>
          <strong class="title-film-name">${item.Title}</strong>
          <p class="about-film">${item.Plot}</p>
          <p class="year-text">${item.Year} &bull; ${item.Type}</p>
        
          </div>
            <button class="add-to-watchlist">
            <img src="images/tag.png" />Watchlist
          </button>
        </div>`,
      )
      .join("");
  } else {
    movieEl.innerHTML = `<p>Film topilmadi</p>`;
  }
});
