import type { Metadata } from "next";

import MaintenancePage from "@/components/mainteance";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Site en maintenance | Pâtisserie Les Jumeaux",
  description: "Notre site revient très bientôt.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenanceRoute() {
  const maintenanceEnabled = process.env.MAINTENANCE_MODE === "true";
  return (
    <>
      {maintenanceEnabled ? <style>{`[data-site-chrome]{display:none!important}`}</style> : null}
      <MaintenancePage />
    </>
  );
}
