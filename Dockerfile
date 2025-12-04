FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json ./

RUN corepack enable && yarn install

COPY . .

RUN yarn build

FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app ./

EXPOSE 1337

CMD ["yarn", "start"]
