import hmac
from fastapi import Header, HTTPException, status
from app.core.config import get_settings


def verify_internal_key(
    x_internal_key: str | None = Header(default=None, alias="X-Internal-Key"),
) -> None:
    """
    Fail-closed internal key verification using constant-time comparison.
    Rejects requests whenever ML_API_INTERNAL_KEY is empty or mismatched.
    """
    expected_key = get_settings().ml_api_internal_key.strip()
    provided_key = (x_internal_key or "").strip()

    if not expected_key or not provided_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "code": "INVALID_INTERNAL_KEY",
                "message": "Unauthorized internal service request.",
            },
        )

    if not hmac.compare_digest(provided_key.encode("utf-8"), expected_key.encode("utf-8")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "code": "INVALID_INTERNAL_KEY",
                "message": "Unauthorized internal service request.",
            },
        )
