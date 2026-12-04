import { cardList } from '../../data';
import Card from '../Card/Card';
import { SCards, SColumn, SColumnTitle } from './Column.styled';

function Column({ status }) {
  return (
    <SColumn>
      <SColumnTitle>
        <p>{status}</p>
      </SColumnTitle>
      <SCards>
        {cardList
          .filter((card) => card.status === status)
          .map((card) => (
            <Card key={card.id} card={card} />
          ))}
      </SCards>
    </SColumn>
  );
}

export default Column;
