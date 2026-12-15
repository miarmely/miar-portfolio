# build stage
FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# production stage
FROM nginx:alpine as production

EXPOSE 80

CMD ["nginx", "-g", "deamon off;"]