import { useState } from 'react';
import Button from '../Button/Button';
import PopUser from '../popups/PopUser/PopUser';
import SHeaderButton from './HeaderButton/HeaderButton.styled';

function Header() {
  const [isModalPopUser, setIsModalPopUser] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="header__block">
          <div className="header__logo _show _light">
            <a href="" target="_self">
              <img src="/images/logo.png" alt="logo" />
            </a>
          </div>
          <div className="header__logo _dark">
            <a href="" target="_self">
              <img src="/images/logo_dark.png" alt="logo" />
            </a>
          </div>
          <nav className="header__nav">
            <Button as={SHeaderButton} idButton="btnMainNew">
              <a href="#popNewCard">Создать новую задачу</a>
            </Button>
            <a
              className="header__user _hover02"
              onClick={() => setIsModalPopUser((prev) => !prev)}
            >
              Ivan Ivanov
            </a>
            <PopUser isOpen={isModalPopUser} />
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
