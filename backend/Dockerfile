FROM node:24-alpine
WORKDIR ./build

ENV NODE_OPTIONS="--max-old-space-size=512"
COPY package.json package-lock.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY . .
EXPOSE 3000
CMD ["npm", "run","dev"]
