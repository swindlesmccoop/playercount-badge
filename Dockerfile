FROM node:22-bookworm-slim

WORKDIR /workspace

CMD ["sh", "-c", "npm ci && npm run build"]
