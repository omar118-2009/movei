// Movie data (this would typically come from an API)
const movieData = {
    id: 8,
    title: "Inception",
    year: "2010",
    genre: "Sci-Fi / Thriller",
    rating: "8.8",
    duration: "148",
    quality: "4K",
    image: "/placeholder.svg?height=600&width=400",
    backgroundImage: "/placeholder.svg?height=1080&width=1920",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    plotSummary: "Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable.",
    director: "Christopher Nolan",
    writer: "Christopher Nolan",
    budget: "$160 million",
    boxOffice: "$836.8 million",
    language: "English",
    country: "USA, UK",
    // 🎯 ضع مسار الفيديو الخاص بك هنا:
    trailerUrl: "Inception.mp4"  // غير هذا المسار
};

// Cast data
const castData = [
    {
        name: "Leonardo DiCaprio",
        character: "Dom Cobb",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
    },
    {
        name: "Marion Cotillard",
        character: "Mal Cobb",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
    },
    {
        name: "Tom Hardy",
        character: "Eames",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    {
        name: "Ellen Page",
        character: "Ariadne",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face"
    },
    {
        name: "Joseph Gordon-Levitt",
        character: "Arthur",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face"
    },
    {
        name: "Cillian Murphy",
        character: "Robert Fischer",
        image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop&crop=face"
    }
];

// Reviews data
let reviewsData = [
    {
        id: 1,
        userName: "MovieLover123",
        userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face",
        rating: 5,
        date: "2024-01-15",
        text: "Absolutely mind-blowing! Christopher Nolan has created a masterpiece that challenges your perception of reality. The visual effects are stunning and the story is incredibly complex yet engaging. Leonardo DiCaprio delivers an outstanding performance."
    },
    {
        id: 2,
        userName: "CinemaFan",
        userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face",
        rating: 4,
        date: "2024-01-10",
        text: "A brilliant concept executed flawlessly. The dream within a dream concept is fascinating and the action sequences are incredible. Some parts can be confusing but that's what makes it so rewatchable."
    },
    {
        id: 3,
        userName: "FilmCritic2024",
        userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face",
        rating: 5,
        date: "2024-01-05",
        text: "One of the best sci-fi films ever made. The cinematography is breathtaking and Hans Zimmer's score is phenomenal. This movie will stay with you long after the credits roll."
    }
];

// Related movies data
const relatedMovies = [
    {
        id: 1,
        title: "Interstellar",
        year: "2014",
        rating: "8.6",
        image: "../postrs image/alien-movie-poster-sigourney-weaver-movie-poster-wallpaper-preview.jpg"
    },
    {
        id: 2,
        title: "The Dark Knight",
        year: "2008",
        rating: "9.0",
        image: "../postrs image/godzilla-movie-poster-vintage-wallpaper-preview.jpg"
    },
    {
        id: 3,
        title: "Dunkirk",
        year: "2017",
        rating: "7.8",
        image: "../postrs image/movies-matrix-movie-poster-poster-the-matrix-resurrections-hd-wallpaper-preview.jpg"
    },
    {
        id: 4,
        title: "Tenet",
        year: "2020",
        rating: "7.3",
        image: "../postrs image/joker-2019-movie-joker-joaquin-phoenix-actor-men-hd-wallpaper-preview.jpg"
    }
];

// DOM Elements
const movieTitle = document.getElementById('movieTitle');
const movieYear = document.getElementById('movieYear');
const movieDuration = document.getElementById('movieDuration');
const movieGenre = document.getElementById('movieGenre');
const moviePoster = document.getElementById('moviePoster');
const heroBackground = document.getElementById('heroBackground');
const qualityBadge = document.getElementById('qualityBadge');
const imdbRating = document.getElementById('imdbRating');
const movieDescription = document.getElementById('movieDescription');
const plotSummary = document.getElementById('plotSummary');
const director = document.getElementById('director');
const writer = document.getElementById('writer');
const budget = document.getElementById('budget');
const boxOffice = document.getElementById('boxOffice');
const language = document.getElementById('language');
const country = document.getElementById('country');
let heartfather = document.getElementById('addToWatchlistBtn');
let heart = document.getElementById('heart');




// local storage

// حالة لتتبع إذا كان مفعل أو لا
let isLiked = false;

heartfather.onclick = function () {
    isLiked = !isLiked;

    if (isLiked) {
        heartfather.style.background = '#f8bf06';
        heart.className = 'fa-solid fa-heart';

        // احفظ بيانات الفيلم في localStorage
        localStorage.setItem('faveMovie', JSON.stringify(movieData));
    } else {
        heartfather.style.background = '';
        heart.className = 'fa-regular fa-heart';

        // احذف الفيلم من localStorage
        localStorage.removeItem('faveMovie');
    }
};


// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadMovieData();
    setupTabs();
    setupRatingSystem();
    setupVideoPlayer();
    setupReviewSystem();
    loadCast();
    loadReviews();
    loadRelatedMovies();
    setupAnimations();
});

// Load movie data
function loadMovieData() {
    movieTitle.textContent = movieData.title;
    movieYear.textContent = movieData.year;
    movieDuration.textContent = movieData.duration + ' min';

    
    imdbRating.textContent = movieData.rating;
    movieDescription.textContent = movieData.description;

}

// Setup tabs functionality
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all tabs and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding pane
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Setup rating system
function setupRatingSystem() {
    const ratingContainers = document.querySelectorAll('.star-rating');
    
    ratingContainers.forEach(container => {
        const stars = container.querySelectorAll('i');
        
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', () => {
                highlightStars(stars, index + 1);
            });
            
            star.addEventListener('mouseleave', () => {
                resetStars(stars);
                showCurrentRating(container);
            });
            
            star.addEventListener('click', () => {
                const rating = index + 1;
                setRating(container, rating);
                showNotification(`You rated this movie ${rating} star${rating > 1 ? 's' : ''}!`, 'success');
            });
        });
    });
}

function highlightStars(stars, count) {
    stars.forEach((star, index) => {
        if (index < count) {
            star.classList.remove('fa-regular');
            star.classList.add('fa-solid');
            star.style.color = '#f8bf06';
        } else {
            star.classList.remove('fa-solid');
            star.classList.add('fa-regular');
            star.style.color = '#b0b0b0';
        }
    });
}

function resetStars(stars) {
    stars.forEach(star => {
        star.classList.remove('fa-solid');
        star.classList.add('fa-regular');
        star.style.color = '#b0b0b0';
    });
}

function showCurrentRating(container) {
    const currentRating = container.getAttribute('data-rating') || 0;
    const stars = container.querySelectorAll('i');
    
    stars.forEach((star, index) => {
        if (index < currentRating) {
            star.classList.remove('fa-regular');
            star.classList.add('fa-solid');
            star.style.color = '#f8bf06';
        }
    });
}

function setRating(container, rating) {
    container.setAttribute('data-rating', rating);
    showCurrentRating(container);
}

// Setup video player
function setupVideoPlayer() {
    const watchTrailerBtn = document.getElementById('watchTrailerBtn');
    const watchMovieBtn = document.getElementById('watchMovieBtn');
    const videoModal = document.getElementById('videoModal');
    const closeVideoBtn = document.getElementById('closeVideoBtn');
    const movieVideo = document.getElementById('movieVideo');
    
    watchTrailerBtn.addEventListener('click', () => {
        openVideoModal(movieData.trailerUrl);
    });
    
    watchMovieBtn.addEventListener('click', () => {
        openVideoModal(movieData.trailerUrl);
    });
    
    closeVideoBtn.addEventListener('click', closeVideoModal);
    
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });
    
    function openVideoModal(videoUrl) {
        movieVideo.src = videoUrl;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeVideoModal() {
        movieVideo.pause();
        movieVideo.src = '';
        videoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Setup review system
function setupReviewSystem() {
    const submitReviewBtn = document.getElementById('submitReviewBtn');
    const reviewText = document.getElementById('reviewText');
    const reviewRating = document.getElementById('reviewRating');
    
    submitReviewBtn.addEventListener('click', () => {
        const rating = reviewRating.getAttribute('data-rating');
        const text = reviewText.value.trim();
        
        if (!rating) {
            showNotification('Please select a rating', 'error');
            return;
        }
        
        if (!text) {
            showNotification('Please write a review', 'error');
            return;
        }
        
        addReview(rating, text);
        reviewText.value = '';
        resetStars(reviewRating.querySelectorAll('i'));
        reviewRating.removeAttribute('data-rating');
        showNotification('Review submitted successfully!', 'success');
    });
}

function addReview(rating, text) {
    const newReview = {
        id: reviewsData.length + 1,
        userName: "You",
        userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face",
        rating: parseInt(rating),
        date: new Date().toISOString().split('T')[0],
        text: text
    };
    
    reviewsData.unshift(newReview);
    loadReviews();
}

// Load cast
function loadCast() {
    const castGrid = document.getElementById('castGrid');
    castGrid.innerHTML = '';
    
    castData.forEach(actor => {
        const castMember = document.createElement('div');
        castMember.className = 'cast-member';
        castMember.innerHTML = `
            <img src="${actor.image}" alt="${actor.name}" onerror="this.src='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face'">
            <h4>${actor.name}</h4>
            <p>${actor.character}</p>
        `;
        castGrid.appendChild(castMember);
    });
}

// Load reviews
function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    reviewsList.innerHTML = '';
    
    reviewsData.forEach(review => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        reviewItem.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <img src="${review.userAvatar}" alt="${review.userName}" class="reviewer-avatar" onerror="this.src='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face'">
                    <div>
                        <div class="reviewer-name">${review.userName}</div>
                        <div class="review-date">${formatDate(review.date)}</div>
                    </div>
                </div>
                <div class="review-rating-display">
                    ${generateStarRating(review.rating)}
                </div>
            </div>
            <p class="review-text">${review.text}</p>
        `;
        reviewsList.appendChild(reviewItem);
    });
}

function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fa-solid fa-star"></i>';
        } else {
            stars += '<i class="fa-regular fa-star"></i>';
        }
    }
    return stars;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Load related movies
function loadRelatedMovies() {
    const relatedMoviesGrid = document.getElementById('relatedMoviesGrid');
    relatedMoviesGrid.innerHTML = '';
    
    relatedMovies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'related-movie-card';
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}" onerror="this.src='https://images.unsplash.com/photo-1489599735734-79b4212bdd26?w=200&h=280&fit=crop&crop=center'">
            <div class="related-movie-info">
                <h4>${movie.title}</h4>
                <div class="related-movie-meta">
                    <span>${movie.year}</span>
                    <div class="related-movie-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${movie.rating}</span>
                    </div>
                </div>
            </div>
        `;
        
        movieCard.addEventListener('click', () => {
            // In a real app, this would navigate to the movie's detail page
            showNotification(`Loading ${movie.title}...`, 'info');
        });
        
        relatedMoviesGrid.appendChild(movieCard);
    });
}

// Setup animations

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
}  {
                document.body.removeChild(notification);
            }


// Handle URL parameters (for when coming from movie list)
function handleURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = urlParams.get('id');
    
    if (movieId) {
        // In a real app, you would fetch movie data based on the ID
        // For now, we'll use the default movie data
        console.log('Loading movie with ID:', movieId);
    }
}

// Initialize URL parameter handling
handleURLParams();

