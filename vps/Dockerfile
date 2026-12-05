FROM node:24-bookworm-slim AS build
WORKDIR /src
COPY . .
ARG SIMPADU_PUBLIC_ORIGIN
ENV SIMPADU_PUBLIC_ORIGIN=${SIMPADU_PUBLIC_ORIGIN}
RUN node vps/prepare.mjs
WORKDIR /src/.vps-build
RUN npm ci
ENV NEXT_TELEMETRY_DISABLED=1
RUN node node_modules/next/dist/bin/next build --webpack

FROM node:24-bookworm-slim AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000 SIMPADU_DB_PATH=/data/simpadu.sqlite
WORKDIR /app
COPY --from=build --chown=node:node /src/.vps-build/.next/standalone/ ./
COPY --from=build --chown=node:node /src/.vps-build/.next/static/ ./.next/static/
COPY --from=build --chown=node:node /src/.vps-build/public/ ./public/
COPY --from=build --chown=node:node /src/.vps-build/drizzle/ ./drizzle/
RUN mkdir /data && chown node:node /data
USER node
VOLUME /data
EXPOSE 3000
CMD ["node","server.js"]
