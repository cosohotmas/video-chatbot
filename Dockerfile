# Multi-stage build for video-chatbot

# --- Backend stage ---
FROM python:3.11-slim AS backend
WORKDIR /app/backend
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/ ./
EXPOSE 8000
CMD ["python", "main.py"]

# --- Frontend stage ---
FROM node:20-slim AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json* ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# --- Final stage ---
FROM nginx:alpine AS final
COPY --from=frontend /app/frontend/dist /usr/share/nginx/html
COPY --from=backend /app/backend /app/backend
EXPOSE 80 8000
CMD ["nginx", "-g", "daemon off;"]