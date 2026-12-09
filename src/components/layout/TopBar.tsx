import { Gift, Mail, Phone, Truck} from "lucide-react";
import NameOfUserInTopBar from "../name-in-topbar/NameOfUserInTopBar";


const PHONE_DISPLAY = "+20 100 682 6497";
const PHONE_HREF = "tel:+18001234567";
const SUPPORT_EMAIL = "support@freshcart.com";

export default function TopBar() {
  return (
    <section
      aria-label="Store information"
      className="w-full border-b border-gray-200 bg-white text-[14px] font-semibold py-1 text-gray-500 hidden lg:block"
    >
      <div className="container mx-auto flex h-9 items-center justify-between gap-4 px-4">
        {/* Promo messages */}
        <ul className="flex min-w-0 items-center gap-5">
          <li className="flex min-w-0 items-center gap-1.5">
            <Truck aria-hidden="true" className="size-3.5 shrink-0 text-green-600" />
            <span className="truncate">
              Free shipping on orders over{" "}
              <span className="font-medium text-green-600">500 EGP</span>
            </span>
          </li>
          <li className="hidden items-center gap-1.5 md:flex">
            <Gift aria-hidden="true" className="size-3.5 shrink-0 text-green-600" />
            <span className="truncate">New Arrivals Daily{" "}</span>
          </li>
        </ul>

        {/* Contact details and secondary links */}
        <div className="flex shrink-0 items-center gap-5">
          <address className="flex items-center gap-5 not-italic">
            <a
              href={PHONE_HREF}
              aria-label={`Call us at ${PHONE_DISPLAY}`}
              className="flex items-center gap-1.5 transition-colors hover:text-green-600 focus-visible:text-green-600 focus-visible:outline-none"
            >
              <Phone aria-hidden="true" className="size-3.5 text-green-600" />
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              aria-label={`Email us at ${SUPPORT_EMAIL}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-green-600 focus-visible:text-green-600 focus-visible:outline-none md:flex"
            >
              <Mail aria-hidden="true" className="size-3.5 text-green-600" />
              <span>{SUPPORT_EMAIL}</span>
            </a>
          </address>
            <NameOfUserInTopBar/>
        </div>
      </div>
    </section>
  );
}
