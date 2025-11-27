# =========================
# 1. Builder stage
# =========================
FROM node:22 AS builder

WORKDIR /app

# Copy package files and install deps
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev=false

# Copy the rest of your source
COPY . .

# Build Next.js
ENV NODE_ENV=production
RUN npm run build

# =========================
# 2. Runner stage
# =========================
FROM node:22 AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV NEXT_TELEMETRY_DISABLED=1

# Copy only what we need to run the app
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json* ./package-lock.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["npm", "run", "start"]
