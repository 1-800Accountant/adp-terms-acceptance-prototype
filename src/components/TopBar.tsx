/**
 * Minimal Client Portal top bar: the 1-800Accountant wordmark on the left and a
 * secure-session note on the right. This is a single-task screen, so there is no
 * nav drawer — just enough chrome to place the page inside the portal.
 */
export function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="brand" aria-label="1-800Accountant Client Portal">
          <span className="brand__mark" aria-hidden="true">A</span>
          <span className="brand__word">1-800Accountant</span>
        </div>
        <div className="topbar__session">
          <svg
            className="topbar__lock"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect x="4" y="10" width="16" height="10" rx="2" fill="currentColor" />
            <path
              d="M8 10V7a4 4 0 0 1 8 0v3"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          Secure session
        </div>
      </div>
    </header>
  );
}
