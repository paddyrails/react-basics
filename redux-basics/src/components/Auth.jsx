import { useDispatch, useSelector } from "react-redux";
import classes from "./Auth.module.css";
import { authActions } from "../store/auth";

const Auth = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    console.log("Clicked");
    dispatch(authActions.login());
  };

  return (
    <main className={classes.auth}>
      {isAuthenticated ? (
        <>My Profile</>
      ) : (
        <section>
          <form onSubmit={handleLoginSubmit}>
            <div className={classes.control}>
              <label htmlFor="email">EMail</label>
              <input type="email" id="email" />
            </div>
            <div className={classes.control}>
              <label htmlFor="password">Password</label>
              <input type="password" id="password" />
            </div>
            <button type="submit">Login</button>
          </form>
        </section>
      )}
    </main>
  );
};

export default Auth;
