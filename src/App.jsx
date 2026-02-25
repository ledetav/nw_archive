import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { TzPage } from './pages/TzPage';
import './styles/animations.css';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tz/:id" element={<TzPage />} />
      </Routes>
    </BrowserRouter>
  );
}
