document.addEventListener('DOMContentLoaded', () => {
    const faveMovie = JSON.parse(localStorage.getItem('faveMovie'));
    const faveContainer = document.getElementById('faveContainer');

    if (faveMovie && faveContainer) {
        faveContainer.innerHTML = `
    <div style="background:#1f1f1f;padding:1rem;border-radius:12px;max-width:300px;margin:0 auto;text-align:center;">
          <a href="../watch/watch.html">      <img src="../postrs image/inception-leonardo-dicaprio-movie-posters-2400x3500-entertainment-movies-hd-art-wallpaper-preview.jpg" alt="${faveMovie.title}" style="width:100%;border-radius:12px;">
                <h3 style="color:#f8bf06;margin:1rem 0;">${faveMovie.title}</h3>
                <p style="color:#ccc;">${faveMovie.genre} | ${faveMovie.year}</p>
                <p style="color:#999;font-size:0.9rem;">${faveMovie.description}</p></a>
            </div>
        `;
    } else if (faveContainer) {
        faveContainer.innerHTML = `<p style="text-align:center;color:#bbb;">لا توجد أفلام مفضلة محفوظة.</p>`;
    }
});
