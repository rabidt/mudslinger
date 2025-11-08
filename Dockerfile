# ---------- Build stage ----------
FROM node:16-bullseye AS builder

WORKDIR /app

# Install deps first (better layer caching)
# Copy package manifest and scripts needed by postinstall
COPY package.json ./
COPY tools ./tools
# Install without running lifecycle scripts (postinstall requires source files)
RUN npm install --no-audit --no-fund --ignore-scripts

# Copy source
COPY . .

# Run postinstall explicitly now that sources are present
RUN npm run postinstall && npm run build


# ---------- Runtime stage ----------
FROM node:16-bullseye-slim AS runtime

ENV NODE_ENV=production
WORKDIR /app

# Bring runtime pieces
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/static ./static
COPY --from=builder /app/tools ./tools

# Ensure configs exist (built during postinstall in builder); copy if present
COPY --from=builder /app/configClient.js ./configClient.js
COPY --from=builder /app/configServer.js ./configServer.js

# Expose the default server port from configServer.default.js
EXPOSE 2010

# Copy configClient.js into static on container start and then run the app
CMD ["sh", "-lc", "npm run prestart && npm start"]

