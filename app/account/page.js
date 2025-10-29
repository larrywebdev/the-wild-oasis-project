import { auth } from "../_lib/auth";

export const metadata = {
  title: "Guest",
};
export default async function AccountPage() {
  const session = await auth();
  const firstName = session.user.name.split(" ").at(0);
  return (
    <h2 className="font-semibold text-2xl text-[#D2AF84] mb-7">
      Welcome, {firstName}
    </h2>
  );
}
