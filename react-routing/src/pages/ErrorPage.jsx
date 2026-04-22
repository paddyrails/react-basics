import MainNavigation from "../components/MainNavigation";
import classes from "./Root.module.css";

function ErrorPage() {
  return (
    <>
      <MainNavigation />
      <main className={classes.content}>
        <h1>Error Page</h1>
        <p>Could not find this page</p>
      </main>
    </>
  );
}

export default ErrorPage;
