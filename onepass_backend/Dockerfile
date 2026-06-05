# OnePass backend — dev/demo uchun yagona bosqichli image
FROM node:22-slim

WORKDIR /app

# Prisma uchun openssl kerak
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate
RUN npm run build

EXPOSE 3000

# Ishga tushganda: schema'ni bazaga yozadi -> demo ma'lumot quyadi -> serverni ishga tushiradi
CMD ["sh", "-c", "npx prisma db push --accept-data-loss --skip-generate && npm run prisma:seed && node dist/main.js"]
