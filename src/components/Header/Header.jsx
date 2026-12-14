import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import { SContainer } from '../Container/Container.styled';
import PopUser from '../popups/PopUser/PopUser';
import {
  SHeader,
  SHeaderBlock,
  SHeaderLogo,
  SHeaderNav,
  SHeaderUser,
} from './Header.styled';
import SHeaderButton from './HeaderButton/HeaderButton.styled';

function Header() {
  const [isModalPopUser, setIsModalPopUser] = useState(false);
  const navigate = useNavigate();

  return (
    <SHeader>
      <SContainer>
        <SHeaderBlock>
          <SHeaderLogo>
            <a href="" target="_self">
              <img src="/images/logo.png" alt="logo" />
            </a>
          </SHeaderLogo>
          <SHeaderLogo>
            <a href="" target="_self">
              <img src="/images/logo_dark.png" alt="logo" />
            </a>
          </SHeaderLogo>
          <SHeaderNav>
            <Button
              as={SHeaderButton}
              idButton="btnMainNew"
              onClick={() => navigate('/popNewCard')}
            >
              Создать новую задачу
            </Button>
            <SHeaderUser onClick={() => setIsModalPopUser((prev) => !prev)}>
              Ivan Ivanov
            </SHeaderUser>
            <PopUser isOpen={isModalPopUser} />
          </SHeaderNav>
        </SHeaderBlock>
      </SContainer>
    </SHeader>
  );
}

export default Header;
