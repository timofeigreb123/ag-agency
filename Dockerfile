FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev   # ← изменили здесь

COPY . .

EXPOSE 3000

CMD ["sh", "-c", "node src/migrations/runner.js && node src/app.js"]