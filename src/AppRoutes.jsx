import { Route, Routes } from 'react-router-dom';
import LogOutPage from './pages/LogOutPage';
import MainPage from './pages/MainPage';
import PopBrowsePage from './pages/PopBrowsePage';
import PopNewCardPage from './pages/PopNewCardPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />}>
        <Route path="card/:id" element={<PopBrowsePage />} />
        <Route path="popNewCard" element={<PopNewCardPage />} />
        <Route path="popExit" element={<LogOutPage />} />
      </Route>
      <Route path="*" element={<h1>Страница не найдена</h1>} />
    </Routes>
  );
}

export default AppRoutes;
