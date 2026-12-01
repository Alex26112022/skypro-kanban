import styled from 'styled-components';
import { media } from '../../../media.styled';
import SButton from '../../Button/Button.styled';

const SHeaderButton = styled(SButton)`
  width: 178px;
  height: 30px;
  margin-right: 20px;

  ${media.sm} {
    z-index: 3;
    position: fixed;
    left: 16px;
    bottom: 30px;
    top: auto;
    width: calc(100vw - 32px);
    height: 40px;
    border-radius: 4px;
    margin-right: 0;
  }
`;

export default SHeaderButton;
