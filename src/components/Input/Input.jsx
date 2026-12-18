import SInput from './Input.styled';

function Input({ children, idInput, nameInput, ...rest }) {
  return (
    <SInput id={idInput || undefined} name={nameInput || undefined} {...rest}>
      {children}
    </SInput>
  );
}

export default Input;
