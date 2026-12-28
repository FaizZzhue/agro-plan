export type HealthResponse = {
  status: string;
  timestamp: string;
  dependencies: {
    database: "ok" | "unavailable";
    mlApi: { status: "ok" | "unavailable"; loadedModelVersion: string | null };
  };
};

export type SettingsViewProps = {
  userName: string;
  userEmail: string;
  role: string;
  roleLabel: string;
  accessibleRoutes: readonly string[];
};
