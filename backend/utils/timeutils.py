from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from config import settings

_TZ = ZoneInfo(settings.APP_TIMEZONE)


def to_local(dt: datetime) -> datetime:
    """Convert a naive-UTC datetime (as stored in the DB) to local time."""
    return dt.replace(tzinfo=timezone.utc).astimezone(_TZ)


def local_now() -> datetime:
    """Current time in the app's local timezone."""
    return datetime.now(_TZ)