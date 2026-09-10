import type { Metadata } from "next";

import MaintenancePage from "@/components/mainteance";

export const metadata: Metadata = {
  title: "Site en maintenance | Pâtisserie Les Jumeaux",
  description: "Notre site revient très bientôt.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenanceRoute() {
  return <MaintenancePage />;
}
