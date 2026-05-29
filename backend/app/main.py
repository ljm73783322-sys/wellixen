from pathlib import Path
import shutil

from fastapi import FastAPI

from app.version import APP_NAME, APP_VERSION

app = FastAPI(title=APP_NAME, version=APP_VERSION)


def _jobs_dir() -> Path:
    return Path(__file__).resolve().parents[1] / "storage" / "jobs"


@app.get("/api/health")
def health() -> dict[str, object]:
    jobs_dir = _jobs_dir()
    storage_ready = False

    try:
        jobs_dir.mkdir(parents=True, exist_ok=True)
        storage_ready = jobs_dir.is_dir()
    except OSError:
        storage_ready = False

    return {
        "ok": storage_ready,
        "app": APP_NAME.lower(),
        "version": APP_VERSION,
        "backend": "running",
        "storage_ready": storage_ready,
        "jobs_dir": str(jobs_dir),
        "ffmpeg_available": shutil.which("ffmpeg") is not None,
        "ffprobe_available": shutil.which("ffprobe") is not None,
    }
