FROM node:24-alpine
WORKDIR /build

ENV NODE_OPTIONS="--max-old-space-size=512"
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
