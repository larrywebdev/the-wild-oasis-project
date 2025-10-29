"use client";
import ReservationCard from "./ReservationCard";
import { deleteReservation } from "../_lib/actions";
import { useOptimistic } from "react";
export default function ReservationList({ bookings }) {
  const [optmisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (curBookings, bookingId) => {
      return curBookings.filter((booking) => booking.id !== bookingId);
    }
  );
  async function handleDelete(bookingId) {
    optimisticDelete(bookingId);
    await deleteReservation(bookingId);
  }
  return (
    <>
      {optmisticBookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </>
  );
}
