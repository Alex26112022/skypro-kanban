// Button.styled.js
import styled from 'styled-components';

const SButton = styled.button`
  border-radius: 4px;
  font-size: 14px;
  line-height: 1;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  text-align: center;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  & a {
    color: inherit;
    text-decoration: none;
  }
`;

export default SButton;
