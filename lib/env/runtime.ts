/**
 * Runtime environment — read via getters so values are resolved when called,
 * not at module init. Use server-side (layout, route handlers, server actions).
 * Do not prefix with NEXT_PUBLIC_ if the value must change without a rebuild.
 */

export type RuntimeEnv = {
  atenxionWidgetScriptUrl: string | undefined;
};

function readEnv(key: string): string | undefined {
  const value = process.env[key]?.trim();
  return value || undefined;
}

export function getRuntimeEnv(): RuntimeEnv {
  return {
    atenxionWidgetScriptUrl: readEnv("ATENXION_WIDGET_SCRIPT_URL"),
  };
}

export function getAtenxionWidgetScriptUrl(): string | undefined {
  return readEnv("ATENXION_WIDGET_SCRIPT_URL");
}
