"use client";

import useAuthSession from "@/hooks/useAuthSession";

const SignInButton = () => {
  const { login, ready } = useAuthSession();

  if (!ready) return null;

  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={login}
        className="w-fit rounded-full bg-grey-moss-900 px-5 py-1.5 font-archivo text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Sign in
      </button>
    </div>
  );
};

export default SignInButton;
