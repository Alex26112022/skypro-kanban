import { useNavigate } from 'react-router-dom';
import Button from '../../Button/Button';
import {
  SPopExit,
  SPopExitBlock,
  SPopExitContainer,
  SPopExitFormGroup,
  SPopExitTtl,
} from './PopExit.styled';
import {
  SPopExitNoButton,
  SPopExitYesButton,
} from './PopExitButton/PopExitButton.styled';
function PopExit() {
  const navigate = useNavigate();

  return (
    <SPopExit id="popExit">
      <SPopExitContainer>
        <SPopExitBlock>
          <SPopExitTtl>
            <h2>Выйти из аккаунта?</h2>
          </SPopExitTtl>
          <form id="formExit" action="#">
            <SPopExitFormGroup>
              <Button
                as={SPopExitYesButton}
                idButton="exitYes"
                type="button"
                onClick={() => navigate('/sign-in')}
              >
                Да, выйти
              </Button>
              <Button
                as={SPopExitNoButton}
                idButton="exitNo"
                type="button"
                onClick={() => navigate('/')}
              >
                Нет, остаться
              </Button>
            </SPopExitFormGroup>
          </form>
        </SPopExitBlock>
      </SPopExitContainer>
    </SPopExit>
  );
}

export default PopExit;
