import styled from 'styled-components';
import SButton from '../../../Button/Button.styled';

const SPopUserButton = styled(SButton)`
  width: 72px;
  height: 30px;
  background: transparent;
  color: #565eef;
  border: 1px solid #565eef;

  &:hover {
    background-color: #33399b;
    color: #ffffff;
  }
`;

export default SPopUserButton;
