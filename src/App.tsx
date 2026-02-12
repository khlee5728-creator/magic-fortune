import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeView from './views/HomeView';
import FortuneView from './views/FortuneView';
import TarotView from './views/TarotView';
import ActivityLayout from './components/ActivityLayout';

function App() {
  return (
    <>
      <div className="mobile-block">
        <h2>Desktop & Tablet Only</h2>
        <p>This activity is designed for desktop and tablet devices. Please access from a larger screen.</p>
      </div>
      <div className="app-content">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route element={<ActivityLayout />}>
              <Route path="/fortune" element={<FortuneView />} />
              <Route path="/tarot" element={<TarotView />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
