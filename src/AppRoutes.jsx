import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import AuthFormPage from './pages/AuthFormPage';
import LogOutPage from './pages/LogOutPage';
import MainPage from './pages/MainPage';
import NotFoundPage from './pages/NotFoundPage';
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
      <Route path="login" element={<AuthFormPage setIsAuth={setIsAuth} />} />
      <Route
        path="register"
        element={<AuthFormPage setIsAuth={setIsAuth} isSignUp />}
      />
      <Route path="exit" element={<LogOutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
