import ReservationList from "@/app/_components/ReservationList";
import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";
import Link from "next/link";
export const metadata = {
  title: "Reservations",
};
export default async function ReservationsPage() {
  // CHANGE
  const session = await auth();
  const bookings = await getBookings(session.user.guestID);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-[#D2AF84] mb-7">
        Your reservations
      </h2>

      {bookings.length === 0 ? (
        <p className="text-lg">
          You have no reservations yet. Check out our{" "}
          <Link className="underline text-[#C69963]" href="/cabins">
            luxury cabins &rarr;
          </Link>
        </p>
      ) : (
        <ul className="space-y-6">
          <ReservationList bookings={bookings} />
        </ul>
      )}
    </div>
  );
}
