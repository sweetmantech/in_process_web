import { useMiniAppProvider } from "@/providers/MiniAppProvider";
import useAuthSession from "@/hooks/useAuthSession";
import useFarcasterWallet from "@/hooks/useFarcasterWallet";

const SignToInProcess = () => {
  const { connect } = useFarcasterWallet();
  const { isMiniApp } = useMiniAppProvider();
  const { login } = useAuthSession();

  const handleSign = () => {
    if (isMiniApp) {
      connect();
      return;
    }

    login();
  };
  return (
    <div className="flex w-full flex-col items-center gap-6 pt-20">
      <p className="font-archivo text-4xl">{`It's time to log into In Process`}</p>
      <button
        type="button"
        onClick={handleSign}
        className="min-w-[200px] rounded-md bg-black py-2 font-archivo text-xl text-white"
      >
        sign in
      </button>
    </div>
  );
};

export default SignToInProcess;
