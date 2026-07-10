# --- Build stage: compile the Vite app to static files ---
FROM node:20-alpine AS build
WORKDIR /app

# Install dependencies from the lockfile for reproducible builds.
COPY package.json package-lock.json ./
RUN npm ci

# Build. The public/ folder (models, audio) is copied into dist/ by Vite.
# Missing .glb models simply fall back to procedural placeholders at runtime.
COPY . .
RUN npm run build

# --- Serve stage: static files behind nginx ---
FROM nginx:1.27-alpine AS serve
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
