import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { Home, Info } from 'lucide-react';

function HomePage() {
  return (
    <div className="p-6">
      <h1 className="flex items-center gap-2 text-2xl font-bold text-blue-600">
        <Home className="w-6 h-6" /> Home Page
      </h1>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex gap-4 p-4 border-b">
        <Link to="/" className="flex items-center gap-1 hover:text-blue-600">
          <Home className="w-4 h-4" /> Home
        </Link>
        <Link to="/about" className="flex items-center gap-1 hover:text-blue-600">
          <Info className="w-4 h-4" /> About
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<div className="p-6">About Page</div>} />
      </Routes>
    </BrowserRouter>
  );
}
