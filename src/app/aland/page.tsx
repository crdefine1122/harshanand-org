import React from "react";
import AlandPageClient from "@/components/aland/AlandPageClient";
import {
  DEFAULT_ALAND_SETTINGS,
  getAlandCmsBundle,
  type AlandCmsBundle,
} from "@/lib/aland-cms";

export const dynamic = "force-dynamic";

export default async function AlandPage() {
  let initialData: AlandCmsBundle = {
    settings: DEFAULT_ALAND_SETTINGS,
    hoblis: [],
    roadmap: [],
    gallery: [],
  };

  try {
    initialData = await getAlandCmsBundle(true);
  } catch (err) {
    console.error("Failed to fetch Aland CMS bundle for SSR:", err);
  }

  return <AlandPageClient initialData={initialData} />;
}
