import './App.css';
import AppRoutes from './AppRoutes';
import { GlobalStyle } from './styles/GlobalStyle';

function App() {
  return (
    <>
      <GlobalStyle />
      <div className="wrapper">
        <AppRoutes />
      </div>
    </>
  );
}

export default App;
