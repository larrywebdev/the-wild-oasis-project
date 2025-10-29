import Image from "next/image";
import { signInAction } from "../_lib/actions";

function SignInButton() {
  const imgSrc = "https://authjs.dev/img/providers/google.svg";
  return (
    <form action={signInAction}>
      <button className="flex items-center gap-6 text-lg border border-[#99B0C7] px-10 py-4 font-medium hover:cursor-pointer">
        <Image src={imgSrc} alt="Google logo" height="24" width="24" />
        <span>Continue with Google</span>
      </button>
    </form>
  );
}

export default SignInButton;
