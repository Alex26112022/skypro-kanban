import styled, { keyframes } from 'styled-components';

const loaderSpin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const SLoaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: calc(100vh - 70px);
  padding: 20px;
  width: 100%;
`;

export const SLoaderSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #eaeef6;
  border-top-color: #565eef;
  border-radius: 50%;
  animation: ${loaderSpin} 0.8s linear infinite;
`;

export const SLoaderText = styled.p`
  font-size: 18px;
  font-weight: 500;
  color: #94a6be;
  letter-spacing: -0.14px;
`;
