# --- API image (Django + DRF) ---
FROM python:3.12-slim

# Keep logs unbuffered and skip writing .pyc files into the container.
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Install dependencies first so this layer stays cached while only code changes.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the project. api/.dockerignore keeps the venv, local DB, and caches out.
COPY . .

# Matches the dashboard nginx upstream (http://backend:8003).
EXPOSE 8003

# Dev server bound to all interfaces so the container is reachable.
# For production, use gunicorn instead (add it to requirements.txt).
CMD ["python", "manage.py", "runserver", "0.0.0.0:8003"]
