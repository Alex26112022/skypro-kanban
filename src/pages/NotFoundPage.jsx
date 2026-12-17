import {
    SNotFound,
    SNotFoundLink,
    SNotFoundText,
    SNotFoundTitle,
} from './NotFoundPage.styled';

function NotFoundPage() {
  return (
    <SNotFound>
      <SNotFoundTitle>404</SNotFoundTitle>
      <SNotFoundText>Страница не найдена</SNotFoundText>
      <SNotFoundLink to="/">Вернуться на главную</SNotFoundLink>
    </SNotFound>
  );
}

export default NotFoundPage;
