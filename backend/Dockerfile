FROM node:20-bullseye-slim

WORKDIR /app

COPY package*.json ./

COPY tsconfig.json ./

RUN npm install

COPY . .


CMD ["npm", "run", "start:dev"]
