import PopAuthForm from '../components/popups/PopAuthForm/PopAuthForm';

function AuthFormPage({ isSignUp = false, setIsAuth }) {
  return <PopAuthForm isSignUp={isSignUp} setIsAuth={setIsAuth} />;
}

export default AuthFormPage;
