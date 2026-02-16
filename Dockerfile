# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build

# Production stage
FROM nginxinc/nginx-unprivileged:alpine

# Copy nginx config and static files
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port (note: port 8080 is used by default in unprivileged images)
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
