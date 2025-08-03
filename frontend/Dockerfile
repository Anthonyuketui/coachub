# --- Build Stage ---
FROM node:18-alpine AS build

# 1. Set working directory in build stage
WORKDIR /app

# 2. Install frontend dependencies
COPY package.json package-lock.json ./
RUN npm ci

# 3. Copy source and build static assets
COPY . ./
RUN npm run build  # outputs optimized files to /app/build

# --- Production Stage ---
FROM nginx:stable-alpine

# 4. Clean default Nginx web root
RUN rm -rf /usr/share/nginx/html/*

# 5. Copy build artifacts from the 'build' stage
COPY --from=build /app/build /usr/share/nginx/html

# 6. Expose port 80 for HTTP traffic
EXPOSE 80

# 7. Run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]