const API_KEY = "https://www.omdbapi.com/?s=batman&apikey";

async function searchMovies() {
  const query = document.getElementById("searchInput").value;

  if (!query) return;

  const res = await fetch(
    `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
  );

  const data = await res.json();

  if (data.Response === "False") {
    document.getElementById("movies").innerHTML = "<p>No movies found</p>";
    return;
  }

  displayMovies(data.Search);
}

function displayMovies(movies) {
  const container = document.getElementById("movies");
  container.innerHTML = "";

  movies.forEach(movie => {
    container.innerHTML += `
      <div class="card">
        <img src="${movie.Poster !== "N/A" ? movie.Poster : ''}" />
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
      </div>
    `;
  });
}