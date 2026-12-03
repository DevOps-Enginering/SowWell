# --- Build stage: compile the Vite/React app ---
FROM node:24 AS build

WORKDIR /app

# Install dependencies from the lockfile first for better layer caching.
COPY package*.json ./
RUN npm ci

# Copy the source and produce the static bundle in /app/dist.
COPY . .
RUN npm run build

# --- Runtime stage: serve the bundle with nginx ---
FROM nginx:stable-alpine

# Install our config (SPA fallback + /api proxy) instead of the stock default.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Only the built static files ship in the final image.
COPY --from=build /app/dist/ /usr/share/nginx/html

EXPOSE 80
