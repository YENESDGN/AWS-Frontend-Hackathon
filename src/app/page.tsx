import { LandingPage } from "@/modules/landing";
import { NAV_ITEMS } from "./navigation";

export default function Home() {
  return <LandingPage homeHref={NAV_ITEMS[0].href} />;
}
