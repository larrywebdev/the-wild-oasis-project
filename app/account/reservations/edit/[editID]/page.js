import { updateReservation } from "@/app/_lib/actions";
import { getBooking, getCabin } from "@/app/_lib/data-service";
import Button from "@/app/_components/Button";

export default async function EditPage({ params }) {
  // CHANGE
  const { editID } = await params;
  const {
    id: reservationID,
    cabinID,
    numGuests,
    observations,
  } = await getBooking(editID);
  const { maxCapacity } = await getCabin(cabinID);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-[#D2AF84] mb-7">
        Edit Reservation #{reservationID}
      </h2>

      <form
        className="bg-[#1B2631] py-8 px-12 text-lg flex gap-6 flex-col"
        action={updateReservation}
      >
        <input type="hidden" name="reservationID" value={reservationID} />
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            defaultValue={numGuests}
            name="numGuests"
            id="numGuests"
            className="px-5 py-3 bg-[#B7C7D7] text-[#2C3D4F] w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            defaultValue={observations}
            name="observations"
            className="px-5 py-3 bg-[#B7C7D7] text-[#2C3D4F] w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <Button>Update reservation</Button>
        </div>
      </form>
    </div>
  );
}
