const API_KEY = "4e914d5f63ca67621f7a5588e833a79b";

const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const endpoints = {
  popular: `${BASE_URL}/movie/popular`,
  top_rated: `${BASE_URL}/movie/top_rated`,
  now_playing: `${BASE_URL}/movie/now_playing`
};

const categoryNames = {
  popular: "Filmes populares",
  top_rated: "Filmes bem avaliados",
  now_playing: "Filmes em cartaz"
};

const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search");
const btnSearch = document.getElementById("btnSearch");
const message = document.getElementById("message");
const categoryTitle = document.getElementById("category-title");
const filterButtons = document.querySelectorAll(".filter-btn");

function showMessage(text) {
  message.textContent = text;
}

function buildUrl(endpoint, query = "") {
  if (query.trim() !== "") {
    return `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`;
  }

  return `${endpoints[endpoint]}?api_key=${API_KEY}&language=pt-BR&page=1`;
}

async function fetchMovies(endpoint = "popular", query = "") {
  try {
    showMessage("Carregando filmes...");

    const url = buildUrl(endpoint, query);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Erro na requisição com a API.");
    }

    const data = await response.json();

    showMessage("");
    return data.results;

  } catch (error) {
    console.error("Erro:", error);
    showMessage("Erro ao carregar os filmes. Verifique sua API Key ou conexão com a internet.");
    return [];
  }
}

function getMovieYear(releaseDate) {
  if (!releaseDate) {
    return "Ano não informado";
  }

  return releaseDate.substring(0, 4);
}

function getMoviePoster(posterPath) {
  if (!posterPath) {
    return "https://via.placeholder.com/500x750/111827/ffffff?text=Sem+Imagem";
  }

  return `${IMAGE_BASE_URL}${posterPath}`;
}

function getMovieOverview(overview) {
  if (!overview) {
    return "Sinopse não disponível para este filme.";
  }

  if (overview.length > 130) {
    return overview.substring(0, 130) + "...";
  }

  return overview;
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.classList.add("movie-card");

  const posterWrapper = document.createElement("div");
  posterWrapper.classList.add("poster-wrapper");

  const poster = document.createElement("img");
  poster.src = getMoviePoster(movie.poster_path);
  poster.alt = `Poster do filme ${movie.title}`;

  const ratingBadge = document.createElement("span");
  ratingBadge.classList.add("rating-badge");
  ratingBadge.textContent = `★ ${movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}`;

  posterWrapper.appendChild(poster);
  posterWrapper.appendChild(ratingBadge);

  const movieInfo = document.createElement("div");
  movieInfo.classList.add("movie-info");

  const title = document.createElement("h3");
  title.textContent = movie.title;

  const meta = document.createElement("p");
  meta.classList.add("movie-meta");
  meta.textContent = `Lançamento: ${getMovieYear(movie.release_date)}`;

  const overview = document.createElement("p");
  overview.classList.add("movie-overview");
  overview.textContent = getMovieOverview(movie.overview);

  movieInfo.appendChild(title);
  movieInfo.appendChild(meta);
  movieInfo.appendChild(overview);

  card.appendChild(posterWrapper);
  card.appendChild(movieInfo);

  return card;
}

function renderMovies(movies) {
  movieList.innerHTML = "";

  if (!movies || movies.length === 0) {
    showMessage("Nenhum filme encontrado.");
    return;
  }

  showMessage("");

  movies.forEach(movie => {
    const card = createMovieCard(movie);
    movieList.appendChild(card);
  });
}

function setActiveButton(selectedButton) {
  filterButtons.forEach(button => {
    button.classList.remove("active");
  });

  selectedButton.classList.add("active");
}

async function loadMoviesByEndpoint(endpoint) {
  searchInput.value = "";
  categoryTitle.textContent = categoryNames[endpoint];

  const movies = await fetchMovies(endpoint);
  renderMovies(movies);
}

async function handleSearch() {
  const query = searchInput.value.trim();

  if (query === "") {
    showMessage("Digite o nome de um filme para buscar.");
    return;
  }

  categoryTitle.textContent = `Resultado da busca: "${query}"`;

  filterButtons.forEach(button => {
    button.classList.remove("active");
  });

  const movies = await fetchMovies("popular", query);
  renderMovies(movies);
}

function addEvents() {
  btnSearch.addEventListener("click", handleSearch);

  searchInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
      handleSearch();
    }
  });

  filterButtons.forEach(button => {
    button.addEventListener("click", async function() {
      const endpoint = button.dataset.endpoint;

      setActiveButton(button);
      await loadMoviesByEndpoint(endpoint);
    });
  });
}

async function init() {
  addEvents();

  const movies = await fetchMovies("popular");
  renderMovies(movies);
}

init();