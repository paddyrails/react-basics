import NewsletterSignup from "../components/NewsLetterSignup";
import PageContent from "../components/PageContent";

function NewsLetterPage() {
  return (
    <PageContent title="Stay updated!">
      <NewsletterSignup />
    </PageContent>
  );
}

export default NewsLetterPage;

export async function action({ request }) {
  const data = await request.formData();
  const email = data.get("email");

  // send to backend newsletter server
  console.log(email);
  return { message: "Successfully signed up for newsletter!" };
}
