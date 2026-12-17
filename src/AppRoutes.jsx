import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import AuthFormPage from './pages/AuthFormPage';
import LogOutPage from './pages/LogOutPage';
import MainPage from './pages/MainPage';
import PopBrowsePage from './pages/PopBrowsePage';
import PopNewCardPage from './pages/PopNewCardPage';
import PrivateRoute from './pages/PrivateRoute';

function AppRoutes() {
  const [isAuth, setIsAuth] = useState(false);

  return (
    <Routes>
      <Route element={<PrivateRoute isAuth={isAuth} />}>
        <Route path="/" element={<MainPage />}>
          <Route path="card/:id" element={<PopBrowsePage />} />
          <Route path="new-card" element={<PopNewCardPage />} />
        </Route>
      </Route>
      <Route path="sign-in" element={<AuthFormPage setIsAuth={setIsAuth} />} />
      <Route
        path="sign-up"
        element={<AuthFormPage setIsAuth={setIsAuth} isSignUp />}
      />
      <Route path="sign-out" element={<LogOutPage />} />
      <Route path="*" element={<h1>Страница не найдена</h1>} />
    </Routes>
  );
}

export default AppRoutes;
