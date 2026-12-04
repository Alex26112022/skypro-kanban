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
  return (
    <SPopExit id="popExit">
      <SPopExitContainer>
        <SPopExitBlock>
          <SPopExitTtl>
            <h2>Выйти из аккаунта?</h2>
          </SPopExitTtl>
          <form id="formExit" action="#">
            <SPopExitFormGroup>
              <Button as={SPopExitYesButton} idButton="exitYes" type="button">
                <a href="modal/signin.html">Да, выйти</a>
              </Button>
              <Button as={SPopExitNoButton} idButton="exitNo" type="button">
                <a href="main.html">Нет, остаться</a>
              </Button>
            </SPopExitFormGroup>
          </form>
        </SPopExitBlock>
      </SPopExitContainer>
    </SPopExit>
  );
}

export default PopExit;
