FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* .npmrc* ./
RUN npm ci || npm install

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

EXPOSE 4000

CMD ["npm", "start"]


