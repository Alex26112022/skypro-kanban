import SButton from './Button.styled';

function Button({ children, idButton, ...rest }) {
  return (
    <SButton id={idButton || undefined} {...rest}>
      {children}
    </SButton>
  );
}

export default Button;
