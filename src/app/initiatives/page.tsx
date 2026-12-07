import React from "react";
import InitiativesSection from "@/components/InitiativesSection";
import {
  DEFAULT_INITIATIVES_SETTINGS,
  getInitiativesCmsBundle,
  type InitiativesCmsBundle,
} from "@/lib/initiatives-cms";

export const dynamic = "force-dynamic";

export default async function InitiativesPage() {
  let initialData: InitiativesCmsBundle = {
    settings: DEFAULT_INITIATIVES_SETTINGS,
    items: [],
  };

  try {
    initialData = await getInitiativesCmsBundle(true);
  } catch (err) {
    console.error("Failed to fetch Initiatives CMS bundle for SSR:", err);
  }

  return <InitiativesSection initialData={initialData} />;
}
