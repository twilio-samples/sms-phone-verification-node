FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY client/package*.json ./client/

RUN npm install
RUN cd client && npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
