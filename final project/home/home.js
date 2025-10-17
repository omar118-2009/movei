// Movie data with better image URLs
const movies = [
  {
    id: 1,
    title: "Wednesday",
    year: "2022",
    genre: "Drama / Thriller",
    rating: "8.2",
    duration: "120",
    quality: "HD",
    image: "../postrs image/movies-dark-wednesday-addams-wednesday-tv-series-movie-poster-hd-wallpaper-preview.jpg",
    description: "A supernatural dark comedy series following Wednesday Addams",
    director: "James Lovato",
    writer: "Alfred Gough, Miles Millar",
    budget: "$57 million",
    boxOffice: "N/A (TV Series)",
    language: "English",
    country: "USA",
    plotSummary:
      "Wednesday Addams is sent to Nevermore Academy, a supernatural boarding school where she attempts to master her psychic powers, thwart a monstrous killing spree of the town citizens, and solve the supernatural mystery that embroiled her parents 25 years ago — all while navigating her new relationships.",
  },
  {
    id: 2,
    title: "Alien",
    year: "1979",
    genre: "Horror / Sci-Fi",
    rating: "8.5",
    duration: "117",
    quality: "HD",
    image: "../postrs image/alien-movie-poster-sigourney-weaver-movie-poster-wallpaper-preview.jpg",
    description: "A classic sci-fi horror film about a deadly alien creature",
    director: "Ridley Scott",
    writer: "Dan O'Bannon",
    budget: "$11 million",
    boxOffice: "$106.3 million",
    language: "English",
    country: "USA, UK",
    plotSummary:
      "The crew of the commercial space tug Nostromo, who are on their way home to Earth, are awakened from their cryo-sleep to investigate a distress call from an alien vessel. The terror begins when the crew encounters a nest of eggs inside the alien ship.",
  },
  {
    id: 3,
    title: "Aquaman",
    year: "2018",
    genre: "Action / Adventure",
    rating: "6.8",
    duration: "143",
    quality: "4K",
    image: "../postrs image/aquaman-dc-comics-justice-league-warner-brothers-wallpaper-preview.jpg",
    description: "The King of Atlantis fights to save his underwater world",
    director: "James Wan",
    writer: "David Leslie Johnson-McGoldrick, Will Beall",
    budget: "$160-200 million",
    boxOffice: "$1.148 billion",
    language: "English",
    country: "USA",
    plotSummary:
      "Arthur Curry, the human-born heir to the underwater kingdom of Atlantis, goes on a quest to prevent a war between the worlds of ocean and land.",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    year: "2019",
    genre: "Action / Adventure",
    rating: "8.4",
    duration: "181",
    quality: "4K",
    image:
      "../postrs image/avengers-endgame-iron-man-robert-downey-jr-captain-america-chris-evans-hd-wallpaper-preview.jpg",
    description: "The final battle against Thanos to save the universe",
    director: "Anthony Russo, Joe Russo",
    writer: "Christopher Markus, Stephen McFeely",
    budget: "$356-400 million",
    boxOffice: "$2.798 billion",
    language: "English",
    country: "USA",
    plotSummary:
      "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
  },
  {
    id: 5,
    title: "Joker",
    year: "2019",
    genre: "Drama / Crime",
    rating: "8.4",
    duration: "122",
    quality: "HD",
    image: "../postrs image/joker-2019-movie-joker-joaquin-phoenix-actor-men-hd-wallpaper-preview.jpg",
    description: "The dark origin story of Gotham's most infamous villain",
    director: "Todd Phillips",
    writer: "Todd Phillips, Scott Silver",
    budget: "$55-70 million",
    boxOffice: "$1.074 billion",
    language: "English",
    country: "USA",
    plotSummary:
      "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime. This path brings him face-to-face with his alter-ego: the Joker.",
  },
  {
    id: 6,
    title: "Star Wars",
    year: "2019",
    genre: "Sci-Fi / Adventure",
    rating: "6.5",
    duration: "142",
    quality: "4K",
    image: "../postrs image/star-wars-movies-star-wars-the-last-jedi-poster-wallpaper-preview.jpg",
    description: "The final chapter of the Skywalker saga",
    director: "J.J. Abrams",
    writer: "Chris Terrio, J.J. Abrams",
    budget: "$275 million",
    boxOffice: "$1.074 billion",
    language: "English",
    country: "USA",
    plotSummary:
      "The surviving members of the resistance face the First Order once again, and the legendary conflict between the Jedi and the Sith reaches its peak bringing the Skywalker saga to its end.",
  },
  {
    id: 7,
    title: "The Matrix",
    year: "1999",
    genre: "Sci-Fi / Action",
    rating: "8.7",
    duration: "136",
    quality: "HD",
    image: "../postrs image/movies-matrix-movie-poster-poster-the-matrix-resurrections-hd-wallpaper-preview.jpg",
    description: "Reality is not what it seems in this groundbreaking film",
    director: "Lana Wachowski, Lilly Wachowski",
    writer: "Lana Wachowski, Lilly Wachowski",
    budget: "$63 million",
    boxOffice: "$467.2 million",
    language: "English",
    country: "USA",
    plotSummary:
      "A computer programmer is led to fight an underground war against powerful computers who have constructed his entire reality with a system called the Matrix.",
  },
  {
    id: 8,
    title: "Inception",
    year: "2010",
    genre: "Sci-Fi / Thriller",
    rating: "8.8",
    duration: "148",
    quality: "4K",
    image:
      "../postrs image/inception-leonardo-dicaprio-movie-posters-2400x3500-entertainment-movies-hd-art-wallpaper-preview.jpg",
    description: "A complex world of dreams within dreams",
    director: "Christopher Nolan",
    writer: "Christopher Nolan",
    budget: "$160 million",
    boxOffice: "$836.8 million",
    language: "English",
    country: "USA, UK",
    plotSummary:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
  },
  {
    id: 9,
    title: "Godzilla",
    year: "2014",
    genre: "Action / Sci-Fi",
    rating: "6.4",
    duration: "123",
    quality: "HD",
    image: "../postrs image/godzilla-movie-poster-vintage-wallpaper-preview.jpg",
    description: "The legendary monster returns to protect Earth",
    director: "Gareth Edwards",
    writer: "Max Borenstein",
    budget: "$160 million",
    boxOffice: "$529.1 million",
    language: "English",
    country: "USA, Japan",
    plotSummary:
      "The world's most famous monster is pitted against malevolent creatures who, bolstered by humanity's scientific arrogance, threaten our very existence.",
  },
  {
    id: 10,
    title: "Black Widow",
    year: "2021",
    genre: "Action / Adventure",
    rating: "6.7",
    duration: "134",
    quality: "4K",
    image: "../postrs image/movies-hollywood-movies-wallpaper-preview.jpg",
    description: "Natasha Romanoff's past comes back to haunt her",
    director: "Cate Shortland",
    writer: "Eric Pearson",
    budget: "$200 million",
    boxOffice: "$379.8 million",
    language: "English",
    country: "USA",
    plotSummary:
      "Natasha Romanoff confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by a force that will stop at nothing to bring her down, Natasha must deal with her history as a spy.",
  },
]

// DOM Elements
const searchInput = document.getElementById("searchInput")
const searchResults = document.getElementById("searchResults")
const moviesGrid = document.getElementById("moviesGrid")

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  renderMovies(movies)
  setupSearch()
  setupAnimations()
  setupImageLoading()
  setupCarouselButtons()
})

// Function to go to movie details page
function goToMovieDetails(movieId) {
  const movie = movies.find((m) => m.id === movieId)
  if (movie) {
    // Save movie data to localStorage for the details page
    localStorage.setItem("selectedMovie", JSON.stringify(movie))
    // Navigate to movie details page
    window.location.href = `../watch/watch.html?id=${movieId}`
  }
}

// Render movies
function renderMovies(moviesToRender) {
  moviesGrid.innerHTML = ""

  moviesToRender.forEach((movie) => {
    const movieCard = createMovieCard(movie)
    moviesGrid.appendChild(movieCard)
  })
}

// Create movie card with navigation to details page
function createMovieCard(movie) {
  const card = document.createElement("div")
  card.className = "movie-card"

  card.innerHTML = `
        <div class="movie-poster">
            <img src="${movie.image}" alt="${movie.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1489599735734-79b4212bdd26?w=280&h=400&fit=crop&crop=center'">
        </div>
        <div class="movie-info">
            <h4>${movie.title}</h4>
            <div class="movie-meta">
                <span class="quality-badge">${movie.quality}</span>
                <span>${movie.year}</span>
            </div>
            <p class="movie-genre">${movie.genre}</p>
            <div class="movie-stats">
                <div>
                    <i class="fa-solid fa-star"></i>
                    <span>${movie.rating}</span>
                </div>
                <div>
                    <i class="fa-solid fa-clock"></i>
                    <span>${movie.duration} min</span>
                </div>
            </div>
        </div>
        <div class="play-icon" onclick="goToMovieDetails(${movie.id})">
            <i class="fa-solid fa-play"></i>
        </div>
    `

  // Add click event to the entire card (excluding play icon)
  card.addEventListener("click", (e) => {
    if (!e.target.closest(".play-icon")) {
      goToMovieDetails(movie.id)
    }
  })

  return card
}

// Setup search functionality
function setupSearch() {
  let searchTimeout

  searchInput.addEventListener("input", function () {
    clearTimeout(searchTimeout)
    const query = this.value.trim()

    if (query.length === 0) {
      hideSearchResults()
      renderMovies(movies)
      return
    }

    // Debounce search
    searchTimeout = setTimeout(() => {
      performSearch(query)
    }, 300)
  })

  // Hide search results when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-group")) {
      hideSearchResults()
    }
  })
}

// Perform search
function performSearch(query) {
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.genre.toLowerCase().includes(query.toLowerCase()) ||
      movie.year.includes(query),
  )

  // Show search results dropdown
  showSearchResults(filteredMovies, query)

  // Update movies grid
  renderMovies(filteredMovies)
}

// Show search results dropdown
function showSearchResults(results, query) {
  searchResults.innerHTML = ""

  if (results.length === 0) {
    searchResults.innerHTML = `
            <div class="search-result-item">
                <div class="search-result-info">
                    <h4>No Results Found</h4>
                    <p>No movies found matching "${query}"</p>
                </div>
            </div>
        `
  } else {
    results.slice(0, 5).forEach((movie) => {
      const resultItem = document.createElement("div")
      resultItem.className = "search-result-item"
      resultItem.innerHTML = `
                <img src="${movie.image}" alt="${movie.title}" onerror="this.src='https://images.unsplash.com/photo-1489599735734-79b4212bdd26?w=60&h=80&fit=crop&crop=center'">
                <div class="search-result-info">
                    <h4>${movie.title}</h4>
                    <p>${movie.genre} • ${movie.year} • ⭐ ${movie.rating}</p>
                </div>
            `

      resultItem.addEventListener("click", () => {
        goToMovieDetails(movie.id)
        hideSearchResults()
        searchInput.value = movie.title
      })

      searchResults.appendChild(resultItem)
    })
  }

  searchResults.style.display = "block"
}

// Hide search results
function hideSearchResults() {
  searchResults.style.display = "none"
}

// Updated showMovieDetails to redirect instead of showing modal
function showMovieDetails(movie) {
  goToMovieDetails(movie.id)
}

// Setup carousel buttons to navigate to details
function setupCarouselButtons() {
  const playButtons = document.querySelectorAll(".play-btn")

  playButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      // Map carousel slides to specific movies
      const carouselMovies = [
        {
          id: 11,
          title: "Shutter Island",
          year: "2010",
          genre: "Drama / Thriller",
          rating: "8.2",
          duration: "138",
          quality: "4K",
          image: "../postrs image/wallpaperflare.com_wallpaper (3).jpg",
          description:
            "A psychological thriller about a U.S. Marshal investigating a psychiatric facility on a remote island.",
          director: "Martin Scorsese",
          writer: "Laeta Kalogridis",
          budget: "$80 million",
          boxOffice: "$294.8 million",
          language: "English",
          country: "USA",
          plotSummary:
            "In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.",
        },
        {
          id: 12,
          title: "Thor: Ragnarok",
          year: "2017",
          genre: "Action / Adventure",
          rating: "7.9",
          duration: "130",
          quality: "4K",
          image: "../postrs image/movies-thor-chris-hemsworth-black-background-wallpaper-preview.jpg",
          description:
            "Thor must escape the alien planet Sakaar in time to save Asgard from Hela and the impending Ragnarök.",
          director: "Taika Waititi",
          writer: "Eric Pearson",
          budget: "$180 million",
          boxOffice: "$854 million",
          language: "English",
          country: "USA",
          plotSummary:
            "Thor is imprisoned on the planet Sakaar, and must race against time to return to Asgard and stop Ragnarök.",
        },
        {
          id: 13,
          title: "Venom",
          year: "2018",
          genre: "Action / Sci-Fi",
          rating: "6.7",
          duration: "112",
          quality: "HD",
          image: "../postrs image/venom-movie-venom-2018-movies-movies-wallpaper-preview.jpg",
          description: "A failed reporter is bonded to an alien entity, one of many symbiotes who have invaded Earth.",
          director: "Ruben Fleischer",
          writer: "Jeff Pinkner, Scott Rosenberg",
          budget: "$100-116 million",
          boxOffice: "$856.1 million",
          language: "English",
          country: "USA",
          plotSummary: "A failed reporter is bonded to an alien entity, one of many symbiotes who have invaded Earth.",
        },
      ]

      const selectedMovie = carouselMovies[index]
      if (selectedMovie) {
        localStorage.setItem("selectedMovie", JSON.stringify(selectedMovie))
        window.location.href = `../watch/watch.html?id=${selectedMovie.id}`
      }
    })
  })
}

// Setup animations
function setupAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe movie cards
  setTimeout(() => {
    const movieCards = document.querySelectorAll(".movie-card")
    movieCards.forEach((card, index) => {
      card.style.opacity = "0"
      card.style.transform = "translateY(50px)"
      card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`
      observer.observe(card)
    })
  }, 100)
}

// Setup image loading
function setupImageLoading() {
  // Add loading states for images
  document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll("img")
    images.forEach((img) => {
      img.addEventListener("load", function () {
        this.style.opacity = "1"
        this.classList.add("loaded")
      })

      img.addEventListener("error", function () {
        this.style.opacity = "1"
        this.classList.add("error")
      })

      if (!img.complete) {
        img.style.opacity = "0.5"
      }
    })
  })
}

// Contact form submission
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector(".contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()
      const textarea = this.querySelector(".contact-textarea")
      const submitBtn = this.querySelector(".submit-btn")

      if (textarea.value.trim() === "") {
        showNotification("Please write your message first", "error")
        return
      }

      // Show loading state
      const originalText = submitBtn.innerHTML
      submitBtn.innerHTML = '<div class="loading"></div> Sending...'
      submitBtn.disabled = true

      // Simulate form submission
      setTimeout(() => {
        showNotification("Message sent successfully! We'll get back to you soon.", "success")
        textarea.value = ""
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
      }, 2000)
    })
  }
})

// Heart icon animation


// Show notification function
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  const colors = {
    success: "linear-gradient(135deg, #00b894, #00cec9)",
    error: "linear-gradient(135deg, #e17055, #fd79a8)",
    info: "linear-gradient(135deg, #f8bf06, #ffd700)",
  }

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: ${type === "info" ? "#171717" : "#ffffff"};
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        max-width: 300px;
    `
  notification.textContent = message

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 3000)
}

// Keyboard navigation for search
searchInput.addEventListener("keydown", (e) => {
  const results = searchResults.querySelectorAll(".search-result-item")
  let currentIndex = -1

  results.forEach((item, index) => {
    if (item.classList.contains("selected")) {
      currentIndex = index
    }
  })

  if (e.key === "ArrowDown") {
    e.preventDefault()
    currentIndex = Math.min(currentIndex + 1, results.length - 1)
    updateSelection(results, currentIndex)
  } else if (e.key === "ArrowUp") {
    e.preventDefault()
    currentIndex = Math.max(currentIndex - 1, -1)
    updateSelection(results, currentIndex)
  } else if (e.key === "Enter" && currentIndex >= 0) {
    e.preventDefault()
    results[currentIndex].click()
  }
})

function updateSelection(results, selectedIndex) {
  results.forEach((item, index) => {
    if (index === selectedIndex) {
      item.classList.add("selected")
      item.style.background = "rgba(248, 191, 6, 0.2)"
    } else {
      item.classList.remove("selected")
      item.style.background = ""
    }
  })
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
