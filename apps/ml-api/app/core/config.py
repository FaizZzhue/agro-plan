from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    service_name: str = "agroplan-ml-api"
    service_version: str = "0.1.0"
    port: int = 8000
    ml_api_internal_key: str = ""
    allowed_origins: str = "http://localhost:3000"
    local_artifact_dir: str = "./artifacts"
    supabase_url: str = ""
    supabase_service_role_key: str = ""
    supabase_storage_bucket: str = "agroplan-artifacts"

    def parsed_allowed_origins(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.allowed_origins.split(",")
            if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    return Settings()
