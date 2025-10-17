// Extended movie database with more movies
const allMovies = [
    {
        id: 1,
        title: "Wednesday",
        year: "2022",
        genre: "Drama / Thriller",
        rating: "8.2",
        duration: "120",
        quality: "HD",
        image: "../postrs image/movies-dark-wednesday-addams-wednesday-tv-series-movie-poster-hd-wallpaper-preview.jpg",
        description: "A supernatural dark comedy series following Wednesday Addams"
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
        description: "A classic sci-fi horror film about a deadly alien creature"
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
        description: "The King of Atlantis fights to save his underwater world"
    },
    {
        id: 4,
        title: "Avengers: Endgame",
        year: "2019",
        genre: "Action / Adventure",
        rating: "8.4",
        duration: "181",
        quality: "4K",
        image: "../postrs image/avengers-endgame-iron-man-robert-downey-jr-captain-america-chris-evans-hd-wallpaper-preview.jpg",
        description: "The final battle against Thanos to save the universe"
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
        description: "The dark origin story of Gotham's most infamous villain"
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
        description: "The final chapter of the Skywalker saga"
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
        description: "Reality is not what it seems in this groundbreaking film"
    },
    {
        id: 8,
        title: "Inception",
        year: "2010",
        genre: "Sci-Fi / Thriller",
        rating: "8.8",
        duration: "148",
        quality: "4K",
        image: "../postrs image/movies-hollywood-movies-wallpaper-preview.jpg",
        description: "A complex world of dreams within dreams"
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
        description: "The legendary monster returns to protect Earth"
    },
    {
        id: 10,
        title: "Black Widow",
        year: "2021",
        genre: "Action / Adventure",
        rating: "6.7",
        duration: "134",
        quality: "4K",
        image: "../postrs image/alien-movie-poster-sigourney-weaver-movie-poster-wallpaper-preview.jpg",
        description: "Natasha Romanoff's past comes back to haunt her"
    },
    {
        id: 11,
        title: "Spider-Man",
        year: "2021",
        genre: "Action / Adventure",
        rating: "8.2",
        duration: "148",
        quality: "4K",
        image: "../postrs image/alien-movie-poster-sigourney-weaver-movie-poster-wallpaper-preview.jpg",
        description: "Peter Parker's identity is revealed to the world"
    },
    {
        id: 12,
        title: "Dune",
        year: "2021",
        genre: "Sci-Fi / Adventure",
        rating: "8.0",
        duration: "155",
        quality: "4K",
        image: "../postrs image/movies-dark-wednesday-addams-wednesday-tv-series-movie-poster-hd-wallpaper-preview.jpg",
        description: "A noble family becomes embroiled in a war for control"
    },
    {
        id: 13,
        title: "Top Gun: Maverick",
        year: "2022",
        genre: "Action / Drama",
        rating: "8.3",
        duration: "130",
        quality: "4K",
        image: "../postrs image/aquaman-dc-comics-justice-league-warner-brothers-wallpaper-preview.jpg",
        description: "Maverick returns to train a new generation of pilots"
    },
    {
        id: 14,
        title: "The Batman",
        year: "2022",
        genre: "Action / Crime",
        rating: "7.8",
        duration: "176",
        quality: "4K",
        image: "../postrs image/godzilla-movie-poster-vintage-wallpaper-preview.jpghttps://images.unsplash.com/photo-1509347528160-9329d33b2588?w=280&h=400&fit=crop&crop=center",
        description: "Batman ventures into Gotham City's underworld"
    },
    {
        id: 15,
        title: "Doctor Strange",
        year: "2022",
        genre: "Action / Fantasy",
        rating: "6.9",
        duration: "126",
        quality: "4K",
        image: "../postrs image/star-wars-movies-star-wars-the-last-jedi-poster-wallpaper-preview.jpg",
        description: "Doctor Strange explores the multiverse of madness"
    },
    {
        id: 16,
        title: "Thor: Love and Thunder",
        year: "2022",
        genre: "Action / Comedy",
        rating: "6.2",
        duration: "119",
        quality: "4K",
        image: "../postrs image/star-wars-movies-star-wars-the-last-jedi-poster-wallpaper-preview.jpg",
        description: "Thor embarks on a journey unlike anything he's ever faced"
    },
    {
        id: 17,
        title: "Avatar: The Way of Water",
        year: "2022",
        genre: "Sci-Fi / Adventure",
        rating: "7.6",
        duration: "192",
        quality: "4K",
        image: "../postrs image/movies-dark-wednesday-addams-wednesday-tv-series-movie-poster-hd-wallpaper-preview.jpg",
        description: "Jake Sully lives with his newfound family on Pandora"
    },
    {
        id: 18,
        title: "Black Panther: Wakanda Forever",
        year: "2022",
        genre: "Action / Drama",
        rating: "6.7",
        duration: "161",
        quality: "4K",
        image: "../postrs image/avengers-endgame-iron-man-robert-downey-jr-captain-america-chris-evans-hd-wallpaper-preview.jpg",
        description: "The people of Wakanda fight to protect their home"
    },
    {
        id: 19,
        title: "Scream",
        year: "2022",
        genre: "Horror / Thriller",
        rating: "6.3",
        duration: "114",
        quality: "HD",
        image: "../postrs image/joker-2019-movie-joker-joaquin-phoenix-actor-men-hd-wallpaper-preview.jpg",
        description: "A new Ghostface killer terrorizes the town of Woodsboro"
    },
    {
        id: 20,
        title: "The Northman",
        year: "2022",
        genre: "Action / Drama",
        rating: "7.0",
        duration: "137",
        quality: "HD",
        image: "../postrs image/movies-hollywood-movies-wallpaper-preview.jpg",
        description: "A young Viking prince seeks revenge for his father's murder"
    },
    // Add more movies to reach 50+ for better pagination demonstration
    {
        id: 21,
        title: "Everything Everywhere All at Once",
        year: "2022",
        genre: "Comedy / Sci-Fi",
        rating: "7.8",
        duration: "139",
        quality: "HD",
        image: "../postrs image/inception-leonardo-dicaprio-movie-posters-2400x3500-entertainment-movies-hd-art-wallpaper-preview.jpg ",
        description: "A woman must connect with parallel universe versions of herself"
    },
    {
        id: 22,
        title: "Nope",
        year: "2022",
        genre: "Horror / Sci-Fi",
        rating: "6.8",
        duration: "130",
        quality: "4K",
        image: "../postrs image/alien-movie-poster-sigourney-weaver-movie-poster-wallpaper-preview.jpg",
        description: "Residents of a lonely gulch attempt to capture a UFO"
    },
    {
        id: 23,
        title: "Minions: The Rise of Gru",
        year: "2022",
        genre: "Comedy / Animation",
        rating: "6.5",
        duration: "87",
        quality: "4K",
        image: "../postrs image/star-wars-movies-star-wars-the-last-jedi-poster-wallpaper-preview.jpg",
        description: "Young Gru tries to join a group of supervillains"
    },
    {
        id: 24,
        title: "Lightyear",
        year: "2022",
        genre: "Animation / Adventure",
        rating: "5.1",
        duration: "105",
        quality: "4K",
        image: "../postrs image/movies-hollywood-movies-wallpaper-preview.jpg",
        description: "The origin story of Buzz Lightyear"
    }
];

// Pagination variables
let currentPage = 1;
const moviesPerPage = 12;
let filteredMovies = [...allMovies];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const moviesGrid = document.getElementById('moviesGrid');
const genreFilter = document.getElementById('genreFilter');
const yearFilter = document.getElementById('yearFilter');
const ratingFilter = document.getElementById('ratingFilter');
const paginationNumbers = document.getElementById('paginationNumbers');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderMovies();
    setupSearch();
    setupFilters();
    setupAnimations();
    updatePagination();
});

// Render movies with pagination
function renderMovies() {
    const startIndex = (currentPage - 1) * moviesPerPage;
    const endIndex = startIndex + moviesPerPage;
    const moviesToShow = filteredMovies.slice(startIndex, endIndex);
    
    moviesGrid.innerHTML = '';
    
    if (moviesToShow.length === 0) {
        moviesGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <h3 style="color: #b0b0b0; margin-bottom: 1rem;">No movies found</h3>
                <p style="color: #777;">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    moviesToShow.forEach((movie, index) => {
        const movieCard = createMovieCard(movie);
        movieCard.style.opacity = '0';
        movieCard.style.transform = 'translateY(50px)';
        movieCard.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        moviesGrid.appendChild(movieCard);
        
        // Trigger animation
        setTimeout(() => {
            movieCard.style.opacity = '1';
            movieCard.style.transform = 'translateY(0)';
        }, 100);
    });
    
    updatePagination();
}

// Create movie card
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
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
        <div class="play-icon">
            <i class="fa-solid fa-play"></i>
        </div>
    `;
    
    card.addEventListener('click', () => {
        showMovieDetails(movie);
    });
    
    return card;
}

// Setup search functionality
function setupSearch() {
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        searchTimeout = setTimeout(() => {
            applyFilters();
            if (query.length > 0) {
                showSearchResults(filteredMovies.slice(0, 5), query);
            } else {
                hideSearchResults();
            }
        }, 300);
    });
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-group')) {
            hideSearchResults();
        }
    });
}

// Setup filters
function setupFilters() {
    [genreFilter, yearFilter, ratingFilter].forEach(filter => {
        filter.addEventListener('change', () => {
            currentPage = 1;
            applyFilters();
        });
    });
}

// Apply all filters
function applyFilters() {
    const searchQuery = searchInput.value.toLowerCase().trim();
    const selectedGenre = genreFilter.value;
    const selectedYear = yearFilter.value;
    const selectedRating = ratingFilter.value;
    
    filteredMovies = allMovies.filter(movie => {
        // Search filter
        const matchesSearch = !searchQuery || 
            movie.title.toLowerCase().includes(searchQuery) ||
            movie.genre.toLowerCase().includes(searchQuery) ||
            movie.year.includes(searchQuery);
        
        // Genre filter
        const matchesGenre = !selectedGenre || 
            movie.genre.toLowerCase().includes(selectedGenre.toLowerCase());
        
        // Year filter
        const matchesYear = !selectedYear || movie.year === selectedYear;
        
        // Rating filter
        const matchesRating = !selectedRating || 
            (selectedRating === '9+' && parseFloat(movie.rating) >= 9.0) ||
            (selectedRating === '8+' && parseFloat(movie.rating) >= 8.0) ||
            (selectedRating === '7+' && parseFloat(movie.rating) >= 7.0) ||
            (selectedRating === '6+' && parseFloat(movie.rating) >= 6.0);
        
        return matchesSearch && matchesGenre && matchesYear && matchesRating;
    });
    
    renderMovies();
}

// Show search results dropdown
function showSearchResults(results, query) {
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-result-item">
                <div class="search-result-info">
                    <h4>No Results Found</h4>
                    <p>No movies found matching "${query}"</p>
                </div>
            </div>
        `;
    } else {
        results.forEach(movie => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <img src="${movie.image}" alt="${movie.title}" onerror="this.src='https://images.unsplash.com/photo-1489599735734-79b4212bdd26?w=60&h=80&fit=crop&crop=center'">
                <div class="search-result-info">
                    <h4>${movie.title}</h4>
                    <p>${movie.genre} • ${movie.year} • ⭐ ${movie.rating}</p>
                </div>
            `;
            
            resultItem.addEventListener('click', () => {
                showMovieDetails(movie);
                hideSearchResults();
                searchInput.value = movie.title;
            });
            
            searchResults.appendChild(resultItem);
        });
    }
    
    searchResults.style.display = 'block';
}

// Hide search results
function hideSearchResults() {
    searchResults.style.display = 'none';
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);
    
    // Update navigation buttons
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    // Generate page numbers
    paginationNumbers.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => {
            currentPage = i;
            renderMovies();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        paginationNumbers.appendChild(pageBtn);
    }
}

// Change page function
function changePage(direction) {
    const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderMovies();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Show movie details modal
function showMovieDetails(movie) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(10px);
    `;
    
    modal.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #1f1f1f, #2a2a2a);
            padding: 2rem;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            position: relative;
            border: 1px solid rgba(248, 191, 6, 0.3);
        ">
            <button onclick="this.parentElement.parentElement.remove()" style="
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                color: #f8bf06;
                font-size: 1.5rem;
                cursor: pointer;
            ">&times;</button>
            <img src="${movie.image}" alt="${movie.title}" style="
                width: 200px;
                height: 280px;
                object-fit: cover;
                border-radius: 8px;
                margin-bottom: 1rem;
            " onerror="this.src='https://images.unsplash.com/photo-1489599735734-79b4212bdd26?w=200&h=280&fit=crop&crop=center'">
            <h2 style="color: #f8bf06; margin-bottom: 1rem;">${movie.title}</h2>
            <p style="color: #b0b0b0; margin-bottom: 1rem;">
                <strong>Rating:</strong> ⭐ ${movie.rating} | 
                <strong>Duration:</strong> ${movie.duration} min | 
                <strong>Year:</strong> ${movie.year}
            </p>
            <p style="color: #b0b0b0; margin-bottom: 1rem;"><strong>Genre:</strong> ${movie.genre}</p>
            <p style="color: #ffffff; line-height: 1.6; margin-bottom: 2rem;">${movie.description}</p>
            <button style="
                background: linear-gradient(135deg, #f8bf06, #ffd700);
                color: #171717;
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-weight: 600;
                cursor: pointer;
                font-size: 1rem;
            ">
                <i class="fa-solid fa-play"></i> Watch Now
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Setup animations

// Contact form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const textarea = this.querySelector('.contact-textarea');
    const submitBtn = this.querySelector('.submit-btn');
    
    if (textarea.value.trim() === '') {
        showNotification('Please write your message first', 'error');
        return;
    }
    
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading"></div> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        textarea.value = '';
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'linear-gradient(135deg, #00b894, #00cec9)',
        error: 'linear-gradient(135deg, #e17055, #fd79a8)',
        info: 'linear-gradient(135deg, #f8bf06, #ffd700)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: ${type === 'info' ? '#171717' : '#ffffff'};
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        max-width: 300px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Keyboard navigation for search
searchInput.addEventListener('keydown', function(e) {
    const results = searchResults.querySelectorAll('.search-result-item');
    let currentIndex = -1;
    
    results.forEach((item, index) => {
        if (item.classList.contains('selected')) {
            currentIndex = index;
        }
    });
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        currentIndex = Math.min(currentIndex + 1, results.length - 1);
        updateSelection(results, currentIndex);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        currentIndex = Math.max(currentIndex - 1, -1);
        updateSelection(results, currentIndex);
    } else if (e.key === 'Enter' && currentIndex >= 0) {
        e.preventDefault();
        results[currentIndex].click();
    }
});

function updateSelection(results, selectedIndex) {
    results.forEach((item, index) => {
        if (index === selectedIndex) {
            item.classList.add('selected');
            item.style.background = 'rgba(248, 191, 6, 0.2)';
        } else {
            item.classList.remove('selected');
            item.style.background = '';
        }
    });
}// Declare the allMovies variable

// Create movie card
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

  // إضافة حدث النقر على الكارد بالكامل للذهاب لصفحة التفاصيل
  card.addEventListener("click", (e) => {
    // تجنب التنفيذ إذا تم النقر على أيقونة التشغيل
    if (!e.target.closest(".play-icon")) {
      goToMovieDetails(movie.id)
    }
  })

  return card
}

// إضافة دالة للانتقال إلى صفحة تفاصيل الفيلم
function goToMovieDetails(movieId) {
  // حفظ بيانات الفيلم في localStorage للوصول إليها في صفحة التفاصيل
  const movie = allMovies.find((m) => m.id === movieId)
  if (movie) {
    localStorage.setItem("selectedMovie", JSON.stringify(movie))
    // الانتقال إلى صفحة التفاصيل
    window.location.href = `../watch/watch.html?id=${movieId}`
  }
}

// Show movie details modal - تحديث للانتقال لصفحة التفاصيل بدلاً من المودال
function showMovieDetails(movie) {
  goToMovieDetails(movie.id)
}
