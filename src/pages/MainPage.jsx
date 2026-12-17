import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Loader from '../components/Loader/Loader';
import Main from '../components/Main/Main';

function MainPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Header />
      {loading ? <Loader /> : <Main />}
      <Outlet />
    </>
  );
}

export default MainPage;
