
FROM node:current-alpine

WORKDIR /app
# RUN npm install axios
# RUN npm install js-cookie

COPY package.json .

RUN npm install

COPY src/ .

CMD ["npm", "run", "start"]