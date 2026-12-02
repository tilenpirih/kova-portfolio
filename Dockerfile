# Flat files behind nginx (same as the Ventic landing): `nuxt generate` writes every page, image size and asset.
FROM node:26-alpine AS build
WORKDIR /app
RUN npm i -g corepack && corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG SITE_URL
ENV SITE_URL=$SITE_URL
RUN pnpm generate && node scripts/check-assets.mjs

FROM nginx:alpine
COPY --from=build /app/.output/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
