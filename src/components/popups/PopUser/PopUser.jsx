import { useNavigate } from 'react-router-dom';
import Button from '../../Button/Button';
import SPopUserButton from './PopUserButton/PopUserButton.styled';
function PopUser({ isOpen }) {
  const isView = isOpen ? 'block' : 'none';
  const navigate = useNavigate();
  return (
    <div
      className="header__pop-user-set pop-user-set"
      style={{ display: isView }}
    >
      {/* <a href="">x</a> */}
      <p className="pop-user-set__name">Ivan Ivanov</p>
      <p className="pop-user-set__mail">ivan.ivanov@gmail.com</p>
      <div className="pop-user-set__theme">
        <p>Темная тема</p>
        <input type="checkbox" className="checkbox" name="checkbox" />
      </div>
      <Button
        as={SPopUserButton}
        type="button"
        onClick={() => navigate('/sign-out')}
      >
        Выйти
      </Button>
    </div>
  );
}

export default PopUser;
