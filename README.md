# A Love Letter in Code ❤️

This is a digital love letter, designed to be personal, elegant, and deeply emotional.

## Setup

1.  **Install dependencies** (if you haven't already):
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```
    Open the link shown in the terminal (usually `http://localhost:5173`).

## Project Structure

-   `src/components/`: Contains all the sections (Hero, Gallery, Love Letter, etc.).
-   `src/assets/Pics/`: Your photos are stored here. The Gallery automatically loads all images from this folder.
-   `src/index.css`: The design system tokens (colors, fonts).

## Customization

### Adding Photos
Simply drop more images into `src/assets/Pics/`. The gallery will automatically pick them up!

### Adding Music
To enable background music:
1.  Add an audio file (e.g., `song.mp3`) to `public/`.
2.  Uncomment the Music Toggle logic in `App.jsx` (currently skipped to keep it clean).
    *Implementation tip: Use the HTML5 `<audio>` tag or `useAudio` hook.*

### The Secret
There is a hidden message in the **Photo Gallery**.
-   **Hint:** Click the **first photo** 5 times to reveal it.

## Tech Stack
-   **React + Vite**
-   **Framer Motion** (for smooth animations)
-   **Vanilla CSS** (for custom, clean styling)

---
*Made with love.*
