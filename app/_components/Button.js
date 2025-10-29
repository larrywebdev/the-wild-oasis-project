"use client";

import { useFormStatus } from "react-dom";
import SpinnerMini from "./SpinnerMini";

export default function Button({ children }) {
  const { pending } = useFormStatus();
  return (
    <button
      className="bg-[#C69963] px-8 py-4 text-[#2C3D4F] font-semibold hover:bg-[#B78343] transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300 cursor-pointer"
      disabled={pending}
    >
      {pending ? <SpinnerMini /> : `${children}`}
    </button>
  );
}
