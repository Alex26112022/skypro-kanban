import styled from 'styled-components';
import { media } from '../../media.styled';

export const SContainer = styled.div`
  max-width: 1260px;
  width: 100%;
  margin: 0 auto;
  padding: 0 30px;

  ${media.sm} {
    padding: 0 16px;
  }
`;
