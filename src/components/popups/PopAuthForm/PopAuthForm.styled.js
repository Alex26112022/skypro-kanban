import styled from 'styled-components';
import { media } from '../../../media.styled';

export const SAuthBg = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
  position: absolute;
  top: 0;
  left: 0;
  z-index: 6;

  ${media.sm} {
    align-items: flex-start;
  }
`;

export const SAuthModal = styled.div`
  width: 368px;
  min-height: 329px;
  border: 0.7px solid #d4dbe5;
  border-radius: 10px;
  padding: 50px 60px;
  background: #fff;
  box-shadow: 0 4px 67px -12px rgba(0, 0, 0, 0.13);

  ${media.sm} {
    width: 343px;
    min-height: 259px;
    padding: 30px 16px;
  }
`;

export const SAuthWrapper = styled.div`
  width: 248px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${media.sm} {
    width: 100%;
    max-width: 343px;
  }
`;

export const SAuthTitle = styled.h2`
  margin: 0;
  font-weight: 700;
  font-size: 20px;
  line-height: 150%;
  letter-spacing: -0.03em;
  text-align: center;
  color: #000;
`;

export const SAuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${media.sm} {
    gap: 20px;
  }
`;

export const SAuthInputs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;

  ${media.sm} {
    gap: 7px;
  }
`;

export const SAuthFormGroup = styled.div`
  text-align: center;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: -0.01em;
  color: rgba(148, 166, 190, 0.4);

  & a {
    color: rgba(148, 166, 190, 0.4);
    text-decoration: underline;
    text-decoration-skip-ink: none;
  }

  ${media.sm} {
    min-height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    letter-spacing: -0.03em;

    & p {
      margin: 0;
    }
  }
`;
