import styled from 'styled-components';
import { media } from '../../../../media.styled';
import SInput from '../../../Input/Input.styled';

const SPopAuthInput = styled(SInput)`
  width: 248px;
  height: 30px;
  padding: 8px 10px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: -0.01em;
  color: #000;

  ${media.sm} {
    width: 343px;
    height: 40px;
    letter-spacing: -0.02em;
    color: #94a6be;
  }
`;

export default SPopAuthInput;
