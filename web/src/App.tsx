import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CharacterGrid } from './pages/CharacterGrid';
import { CharacterDetail } from './pages/CharacterDetail';
import { WingsOfDefiance } from './pages/WingsOfDefiance';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CharacterGrid />} />
        <Route path="/character/:id" element={<CharacterDetail />} />
        <Route path="/wings-of-defiance" element={<WingsOfDefiance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
