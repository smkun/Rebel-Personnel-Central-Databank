import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CharacterGrid } from './pages/CharacterGrid';
import { CharacterDetail } from './pages/CharacterDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CharacterGrid />} />
        <Route path="/character/:id" element={<CharacterDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
