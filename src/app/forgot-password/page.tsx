import { ForgotForm } from "./ForgotForm";

export const metadata = { title: "Forgot password" };

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ expired?: string }>;
}) {
  const query = await searchParams;
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-10 md:py-16">
      <ForgotForm expired={query.expired === "1"} />
    </main>
  );
}