import { Josefin_Sans } from "next/font/google";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";
import "./_styles/globals.css";
const josefin_font = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s: The Wild Oasis",
    default: "Welcome: The Wild Oasis",
  },
  description: "The Wildest Cabins",
};
const date = new Date();
const year = date.getFullYear();
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin_font.className} min-h-screen flex flex-col text-[#D4DEE7] bg-[#141C24]`}
      >
        <Header />
        <div className="flex-1 px-8 py-12 grid">
          <main className="max-w-7xl mx-auto w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
