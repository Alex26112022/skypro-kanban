import { Link, useNavigate } from 'react-router-dom';
import Button from '../../Button/Button';
import Input from '../../Input/Input';
import SPopAuthButton from './PopAuthButton/PopAuthButton.styled';
import {
  SAuthBg,
  SAuthForm,
  SAuthFormGroup,
  SAuthInputs,
  SAuthModal,
  SAuthTitle,
  SAuthWrapper,
} from './PopAuthForm.styled';
import SPopAuthInput from './PopAuthInput/PopAuthInput.styled';

const PopAuthForm = ({ isSignUp = false, setIsAuth }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      navigate('/sign-in'); // регистрация → на вход
    } else {
      setIsAuth(true); // вход → авторизуем
      navigate('/'); // и на главную
    }
  };

  return (
    <SAuthBg>
      <SAuthModal>
        <SAuthWrapper>
          <SAuthTitle>{isSignUp ? 'Регистрация' : 'Вход'}</SAuthTitle>
          <SAuthForm id="form">
            <SAuthInputs>
              {isSignUp && (
                <Input
                  as={SPopAuthInput}
                  type="text"
                  name="name"
                  id="formname"
                  placeholder="Имя"
                />
              )}
              <Input
                as={SPopAuthInput}
                type="text"
                name="login"
                id="formlogin"
                placeholder="Эл. почта"
              />
              <Input
                as={SPopAuthInput}
                type="password"
                name="password"
                id="formpassword"
                placeholder="Пароль"
              />
            </SAuthInputs>

            <Button
              as={SPopAuthButton}
              onClick={handleSubmit}
              type="button"
              idButton="btnAuth"
            >
              {isSignUp ? 'Зарегистрироваться' : 'Войти'}
            </Button>

            {!isSignUp && (
              <SAuthFormGroup>
                <p>
                  Нужно зарегистрироваться?{' '}
                  <Link to="/sign-up">Регистрируйтесь здесь</Link>
                </p>
              </SAuthFormGroup>
            )}
            {isSignUp && (
              <SAuthFormGroup>
                <p>
                  Уже есть аккаунт? <Link to="/sign-in">Войдите здесь</Link>
                </p>
              </SAuthFormGroup>
            )}
          </SAuthForm>
        </SAuthWrapper>
      </SAuthModal>
    </SAuthBg>
  );
};

export default PopAuthForm;
