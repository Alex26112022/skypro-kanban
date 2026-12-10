import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainPage from './pages/MainPage';
import PopBrowsePage from './pages/PopBrowsePage';

function AppRoutes() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<MainPage />}>
        <Route path="card/:id" element={<PopBrowsePage />} />
      </Route>
      <Route path="*" element={<h1>Страница не найдена</h1>} />
    </Routes>
  );
}

export default AppRoutes;
