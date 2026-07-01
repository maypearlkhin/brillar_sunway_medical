import Script from "next/script";
import { getAtenxionWidgetScriptUrl } from "@/lib/env/runtime";

export default function AtenxionWidgetScript() {
  const src = getAtenxionWidgetScriptUrl();
  if (!src) return null;

  return (
    <Script
      id="atenxion-widget"
      src={src}
      strategy="afterInteractive"
    />
  );
}
