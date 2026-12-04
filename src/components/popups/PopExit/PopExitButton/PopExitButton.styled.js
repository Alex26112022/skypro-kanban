// src/components/popups/PopExit/PopExitButton/PopExitButton.styled.js
import styled from 'styled-components';
import { media } from '../../../../media.styled';
import SButton from '../../../Button/Button.styled';

export const SPopExitYesButton = styled(SButton)`
  width: 153px;
  height: 30px;
  background-color: #565eef;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  margin-right: 10px;

  &:hover {
    background-color: #33399b;
  }

  ${media.xs} {
    width: 100%;
    height: 40px;
    margin-right: 0;
    margin-bottom: 10px;
  }
`;

export const SPopExitNoButton = styled(SButton)`
  width: 153px;
  height: 30px;
  background-color: transparent;
  color: #565eef;
  border: 0.7px solid #565eef;
  border-radius: 4px;

  &:hover {
    background-color: #33399b;
    color: #ffffff;
  }

  ${media.xs} {
    width: 100%;
    height: 40px;
  }
`;
