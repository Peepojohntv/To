# TikTok Clone Proof-of-Concept

This is a simple proof-of-concept for a TikTok-like application. It's a single web page that displays a vertically scrollable feed of videos.

## Features

*   **Vertically scrollable video feed:** Scroll up and down to see different videos.
*   **Full-screen layout:** Videos take up the full screen, similar to the TikTok app.
*   **Scroll snapping:** The page snaps to the next video as you scroll.
*   **Autoplay on scroll:** Videos automatically play when they come into view and pause when they scroll out of view.
*   **Click to play/pause:** You can also click on a video to play or pause it.

## How to Run

1.  **Start a local web server.**
    Since the application loads external video files, it needs to be served by a web server to avoid CORS issues. You can use any simple web server. For example, if you have Python installed, you can run the following command in the project's root directory:
    ```bash
    python -m http.server
    ```
2.  **Open the application in your browser.**
    Navigate to `http://localhost:8000/` (or the appropriate URL for your server).

## Known Issues

*   **Video Playback in Local Filesystem:** Due to browser security restrictions (CORS), the videos may not load if you open the `index.html` file directly from your local filesystem (using a `file://` URL). Please use a local web server as described above.
