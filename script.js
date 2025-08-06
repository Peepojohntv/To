document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('.video-container video');

    const observerOptions = {
        root: document.querySelector('.video-container'),
        rootMargin: '0px',
        threshold: 0.8 // Play when at least 80% of the video is visible
    };

    const videoObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                // Pause all other videos
                videos.forEach(v => {
                    if (v !== video) {
                        v.pause();
                    }
                });

                // Play the current video
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        // Autoplay was prevented.
                        console.error("Autoplay was prevented:", error);
                        // We could show a play button here if we wanted.
                    });
                }
            } else {
                video.pause();
            }
        });
    }, observerOptions);

    videos.forEach(video => {
        videoObserver.observe(video);

        // Add a click listener to toggle play/pause
        video.addEventListener('click', () => {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });
    });

    const likeIcons = document.querySelectorAll('.like-icon');
    likeIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            icon.classList.toggle('liked');
        });
    });
});
