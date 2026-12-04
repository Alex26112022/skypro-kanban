import { SLoaderSpinner, SLoaderText, SLoaderWrapper } from './Loader.styled';

function Loader() {
  return (
    <SLoaderWrapper>
      <SLoaderSpinner />
      <SLoaderText>Данные загружаются…</SLoaderText>
    </SLoaderWrapper>
  );
}

export default Loader;
