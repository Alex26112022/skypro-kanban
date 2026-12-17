import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const SNotFound = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 0 16px;
  text-align: center;
  background: #eaeef6;
`;

export const SNotFoundTitle = styled.h1`
  margin: 0;
  font-weight: 700;
  font-size: 120px;
  line-height: 1;
  color: #565eef;
`;

export const SNotFoundText = styled.p`
  margin: 0;
  font-weight: 500;
  font-size: 20px;
  line-height: 150%;
  color: #000;
`;

export const SNotFoundLink = styled(Link)`
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 20px;
  height: 40px;
  border-radius: 4px;
  background: #565eef;
  color: #fff;
  font-weight: 500;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition: background-color 0.2s ease;

  &:hover {
    background: #33399b;
  }
`;
