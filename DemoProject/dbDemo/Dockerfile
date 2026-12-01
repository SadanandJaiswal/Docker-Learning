FROM node

WORKDIR /myapp

COPY package*.json ./
COPY app.js ./

RUN npm install mysql2 prompt-sync

CMD ["node", "app.js"]