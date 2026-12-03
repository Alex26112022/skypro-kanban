import styled from 'styled-components';
import { media } from '../../media.styled';

export const SMain = styled.main`
  width: 100%;
  background-color: #eaeef6;
`;

export const SMainBlock = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 25px 0 49px;

  ${media.lg} {
    padding: 40px 0 64px;
  }
`;

export const SMainContent = styled.div`
  width: 100%;
  display: flex;

  ${media.lg} {
    display: block;
  }
`;
