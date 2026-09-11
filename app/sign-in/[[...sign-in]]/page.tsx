import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fffaf2] px-5 py-16 sm:px-8">
      <SignIn />
    </div>
  );
}
