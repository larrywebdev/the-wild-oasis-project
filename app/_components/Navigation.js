import Link from "next/link";
import { auth } from "../_lib/auth";

export default async function Navigation() {
  const session = await auth();
  return (
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/cabins"
            className="hover:text-[#D2AF84] transition-colors"
          >
            Cabins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-[#D2AF84] transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          {session?.user?.image ? (
            <Link
              href="/account"
              className="hover:text-[#D2AF84] transition-colors"
            >
              <div className="flex gap-2 items-center">
                <span>
                  <img
                    className="h-7 rounded-full"
                    src={session.user.image}
                    alt="Profile picture"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span>Guest area</span>
              </div>
            </Link>
          ) : (
            <Link
              href="/account"
              className="hover:text-[#D2AF84] transition-colors"
            >
              Guest area
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
