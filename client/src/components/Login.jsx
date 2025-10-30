import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="authLayout">
      <div className="panel authCard">
        <h1 className="authTitle">Sign in to continue</h1>
        <p className="authSubtitle">
          Choose your provider to start searching and save your history.
        </p>
        <div className="loginBtns">
          <button className="btn primary" onClick={() => login('google')}>
            Continue with Google
          </button>
          <button className="btn" onClick={() => login('github')}>
            Continue with GitHub
          </button>
          <button className="btn" onClick={() => login('facebook')}>
            Continue with Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
