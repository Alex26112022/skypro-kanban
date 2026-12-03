import Column from '../Column/Column';
import { SContainer } from '../Container/Container.styled';
import { SMain, SMainBlock, SMainContent } from './Main.styled';

function Main() {
  return (
    <SMain>
      <SContainer>
        <SMainBlock>
          <SMainContent>
            <Column status="Без статуса" />
            <Column status="Нужно сделать" />
            <Column status="В работе" />
            <Column status="Тестирование" />
            <Column status="Готово" />
          </SMainContent>
        </SMainBlock>
      </SContainer>
    </SMain>
  );
}

export default Main;
