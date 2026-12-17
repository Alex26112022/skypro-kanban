import styled from 'styled-components';
import { media } from '../../../../media.styled';
import SButton from '../../../Button/Button.styled';

const SPopAuthButton = styled(SButton)`
  background-color: #565eef;
  color: #ffffff;
  border: none;
  width: 178px;
  height: 30px;
  margin-right: 20px;

  &:hover {
    background-color: #33399b;
  }

  ${media.sm} {
    z-index: 3;
    position: fixed;
    left: 16px;
    bottom: 30px;
    top: auto;
    width: calc(100vw - 32px);
    height: 40px;
    margin-right: 0;
  }
`;

export default SPopAuthButton;
