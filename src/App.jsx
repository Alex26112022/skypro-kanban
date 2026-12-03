import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import Main from './components/Main/Main';
import PopBrowse from './components/popups/PopBrowse/PopBrowse';
import PopExit from './components/popups/PopExit/PopExit';
import PopNewCard from './components/popups/PopNewCard/PopNewCard';
import { GlobalStyle } from './styles/GlobalStyle';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <GlobalStyle />
      <div className="wrapper">
        <Header />
        {loading ? <Loader /> : <Main />}
        <PopExit />
        <PopNewCard />
        <PopBrowse />
      </div>
    </>
  );
}

export default App;
