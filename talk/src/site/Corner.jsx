// The way out, in the corner of every page: back to the author's homepage, and the code of this site. Faint until
// pointed at, so that it stays out of the slides. A fork sets its own with VITE_HOME_URL and VITE_REPO_URL.

const HOME = import.meta.env.VITE_HOME_URL ?? 'https://lixinze.xyz';
const REPO = import.meta.env.VITE_REPO_URL ?? 'https://github.com/Xinze-Li-Moqian/APS1053Slides';

export function Corner() {
  return (
    <nav className="corner">
      <a href={HOME}>← Xinze Li</a>
      <a href={REPO} target="_blank" rel="noreferrer" title="The code of this site, on GitHub">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.7.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
        Code
      </a>
    </nav>
  );
}
