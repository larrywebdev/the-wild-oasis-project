import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid";
import { signOutAction } from "../_lib/actions";

function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button className="py-3 px-5 hover:bg-[#1B2631] hover:text-[#D4DEE7] hover:cursor-pointer transition-colors flex items-center gap-4 font-semibold text-[#B7C7D7] w-full">
        <ArrowRightStartOnRectangleIcon className="h-5 w-5 text-[#4C6B8A]" />
        <span>Sign out</span>
      </button>
    </form>
  );
}

export default SignOutButton;
