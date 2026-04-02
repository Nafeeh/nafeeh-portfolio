import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="relative min-h-screen bg-primary selection:bg-accent-purple/30 selection:text-white">
      <Navbar />
      <main className="pt-24 min-h-[calc(100vh-100px)]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
