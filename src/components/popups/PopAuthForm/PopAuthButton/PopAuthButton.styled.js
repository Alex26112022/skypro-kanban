import styled from 'styled-components';
import { media } from '../../../../media.styled';
import SButton from '../../../Button/Button.styled';

const SPopAuthButton = styled(SButton)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 248px;
  height: 30px;
  padding: 8px 10px;
  border-radius: 4px;
  background: #565eef;
  color: #fff;
  border: none;
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: -0.01em;
  text-align: center;

  &:hover {
    background: #33399b;
  }

  ${media.sm} {
    width: 343px;
    height: 40px;
  }
`;

export default SPopAuthButton;
