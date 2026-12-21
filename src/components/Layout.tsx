import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Перейти до основного вмісту
      </a>
      <Header />
      <main id="main-content" className="main-content container">
        {children}
      </main>
      <Footer />
    </div>
  );
}
