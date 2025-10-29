import Link from "next/link";

function LoginMessage() {
  return (
    <div className="grid bg-[#2C3D4F] ">
      <p className="text-center text-xl py-12 self-center">
        Please{" "}
        <Link href="/login" className="underline text-[#C69963]">
          login
        </Link>{" "}
        to reserve this
        <br /> cabin right now
      </p>
    </div>
  );
}

export default LoginMessage;
