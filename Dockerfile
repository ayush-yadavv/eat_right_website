# ─── Build stage ───
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# ─── Build-time config validation ───
# Run validation before build to fail fast on missing critical configs
# Supports both stage and prod via APP_ENV build arg
ARG APP_ENV=prod
RUN npm run validate:config -- --build-env=${APP_ENV}

# Build the Next.js application
RUN npm run build

# ─── Runtime stage ───
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]