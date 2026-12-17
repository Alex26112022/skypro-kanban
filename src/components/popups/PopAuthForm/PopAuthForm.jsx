import { Link, useNavigate } from 'react-router-dom';
import Button from '../../Button/Button';
import Input from '../../Input/Input';
import SPopAuthButton from './PopAuthButton/PopAuthButton.styled';
import SPopAuthInput from './PopAuthInput/PopAuthInput.styled';

const PopAuthForm = ({ isSignUp = false, setIsAuth }) => {
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuth(true);
    navigate('/');
  };
  return (
    <div className="bg">
      <div className="modal">
        <div className="wrapper">
          <h2 className="title">{isSignUp ? 'Регистрация' : 'Вход'}</h2>
          <form className="form" id="form" action="#">
            <div className="input-wrapper">
              {isSignUp && (
                <Input
                  as={SPopAuthInput}
                  tag="input"
                  className="auth-input"
                  type="text"
                  name="name"
                  id="formname"
                  placeholder="Имя"
                />
              )}
              <Input
                as={SPopAuthInput}
                tag="input"
                className="auth-input"
                type="text"
                name="login"
                id="formlogin"
                placeholder="Эл. почта"
              />
              <Input
                as={SPopAuthInput}
                tag="input"
                type="password"
                name="password"
                id="formpassword"
                placeholder="Пароль"
              />
            </div>

            <Button
              as={SPopAuthButton}
              onClick={handleLogin}
              type="secondary"
              fullWidth={true}
              className="button-enter"
              idButton="btnAuth"
            >
              {isSignUp ? 'Зарегистрироваться' : 'Войти'}
            </Button>

            {!isSignUp && (
              <div className="form-group">
                <p>Нужно зарегистрироваться?</p>
                <Link to="/sign-up">Регистрируйтесь здесь</Link>
              </div>
            )}
            {isSignUp && (
              <div className="form-group">
                <p>
                  Есть аккаунт? <Link to="/sign-in">Войдите здесь</Link>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default PopAuthForm;
