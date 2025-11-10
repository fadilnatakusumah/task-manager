# Dockerfile
FROM node:20-slim AS base

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Set the default command
CMD ["pnpm", "run", "dev"]
