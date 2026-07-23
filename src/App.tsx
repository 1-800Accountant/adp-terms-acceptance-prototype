import { TopBar } from './components/TopBar';
import { AuthorizeCaa } from './components/AuthorizeCaa';

/**
 * Single-page prototype: the ADP Client Account Authorization (CAA)
 * terms-acceptance screen, placed inside light Client Portal chrome.
 */
export default function App() {
  return (
    <>
      <TopBar />
      <main className="shell">
        <AuthorizeCaa />
      </main>
    </>
  );
}
