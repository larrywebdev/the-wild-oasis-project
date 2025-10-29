import Spinner from "@/app/_components/Spinner";

export default function CabinsLoading() {
  return (
    <div className="grid items-center justify-center">
      <Spinner />
      <p className="mt-3 text-xl text-[#B7C7D7]">Loading...</p>
    </div>
  );
}
