import Link from "next/link";

export default function NotFound() {
  return (
    <main className="text-center space-y-6 mt-4">
      <h1 className="text-3xl font-semibold">
        This reservation could not be found :(
      </h1>
      <Link
        href="/account/reservations"
        className="inline-block bg-[#C69963] text-[#2C3D4F] px-6 py-3 text-lg"
      >
        Back to Reservations
      </Link>
    </main>
  );
}
