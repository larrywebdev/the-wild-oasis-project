"use client";
import { TrashIcon } from "@heroicons/react/24/solid";
import { useTransition } from "react";
import SpinnerMini from "./SpinnerMini";

function DeleteReservation({ bookingId, onDelete }) {
  const [isPending, startTransition] = useTransition();
  const handleDelete = () => {
    if (confirm("Are you sure?")) startTransition(() => onDelete(bookingId));
  };
  return (
    <button
      className="group flex items-center gap-2 uppercase text-xs font-bold text-[#99B0C7] flex-grow px-3 hover:bg-[#B78343] transition-colors hover:text-[#1B2631] hover:cursor-pointer"
      onClick={handleDelete}
      disabled={isPending}
    >
      {!isPending ? (
        <>
          <TrashIcon className="h-5 w-5 text-[#4C6B8A] group-hover:text-[#2C3D4F] transition-colors" />
          <span className="mt-1">Delete</span>
        </>
      ) : (
        <span className="mx-auto">
          <SpinnerMini />
        </span>
      )}
    </button>
  );
}

export default DeleteReservation;
