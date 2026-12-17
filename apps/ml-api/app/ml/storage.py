"""Artifact persistence for .joblib models (local disk + optional Supabase Storage)."""

from __future__ import annotations

from pathlib import Path
from typing import Any
import httpx
import joblib
from app.core.config import get_settings

APP_ROOT = Path(__file__).resolve().parents[2]
BASELINE_ARTIFACT_NAME = "baseline/baseline-model.joblib"


def resolve_artifact_dir() -> Path:
    settings = get_settings()
    configured = Path(settings.local_artifact_dir)
    if not configured.is_absolute():
        configured = (APP_ROOT / configured).resolve()
    configured.mkdir(parents=True, exist_ok=True)
    return configured


def resolve_baseline_path() -> Path:
    baseline_dir = resolve_artifact_dir() / "baseline"
    baseline_dir.mkdir(parents=True, exist_ok=True)
    return baseline_dir / "baseline-model.joblib"


def _sanitize_relative_path(artifact_path: str) -> Path:
    normalized = artifact_path.replace("\\", "/").lstrip("/")
    if ".." in Path(normalized).parts:
        raise ValueError("Invalid artifact path traversal.")
    return resolve_artifact_dir() / normalized


def save_artifact(bundle: dict[str, Any], artifact_path: str) -> str:
    target = _sanitize_relative_path(artifact_path)
    target.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(bundle, target, compress=3)
    _try_upload_supabase(target, artifact_path)
    return artifact_path


def load_artifact(artifact_path: str) -> tuple[dict[str, Any], str]:
    """Load requested .joblib bundle; fall back to local baseline when unavailable."""
    if artifact_path and artifact_path != "baseline":
        candidate = _sanitize_relative_path(artifact_path)
        if not candidate.exists():
            _try_download_supabase(artifact_path, candidate)
        if candidate.exists():
            return joblib.load(candidate), artifact_path

    baseline = resolve_baseline_path()
    if baseline.exists():
        return joblib.load(baseline), BASELINE_ARTIFACT_NAME

    raise FileNotFoundError(
        f"Model artifact '{artifact_path}' and baseline artifact were not found."
    )


def _try_upload_supabase(local_file: Path, remote_path: str) -> None:
    settings = get_settings()
    if not settings.supabase_url or not settings.supabase_service_role_key:
        return
    url = (
        f"{settings.supabase_url.rstrip('/')}/storage/v1/object/"
        f"{settings.supabase_storage_bucket}/{remote_path.lstrip('/')}"
    )
    headers = {
        "Authorization": f"Bearer {settings.supabase_service_role_key}",
        "Content-Type": "application/octet-stream",
        "x-upsert": "true",
    }
    try:
        with local_file.open("rb") as handle:
            httpx.post(url, headers=headers, content=handle.read(), timeout=15.0)
    except httpx.HTTPError:
        # Local artifact remains available if remote storage is temporarily unreachable
        return


def _try_download_supabase(remote_path: str, local_file: Path) -> None:
    settings = get_settings()
    if not settings.supabase_url or not settings.supabase_service_role_key:
        return
    url = (
        f"{settings.supabase_url.rstrip('/')}/storage/v1/object/"
        f"{settings.supabase_storage_bucket}/{remote_path.lstrip('/')}"
    )
    headers = {"Authorization": f"Bearer {settings.supabase_service_role_key}"}
    try:
        resp = httpx.get(url, headers=headers, timeout=15.0)
        if resp.status_code == 200:
            local_file.parent.mkdir(parents=True, exist_ok=True)
            local_file.write_bytes(resp.content)
    except httpx.HTTPError:
        return
