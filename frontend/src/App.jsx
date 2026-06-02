import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import LoadingScreen from './components/loader/LoadingScreen';

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        {!loaded && (
          <LoadingScreen key="loader" onComplete={() => setLoaded(true)} />
        )}
      </AnimatePresence>

      {loaded && (
        <MainLayout>
          <HomePage />
        </MainLayout>
      )}
    </BrowserRouter>
  );
}

export default App;
