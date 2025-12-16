# ---------- Base Image ----------
FROM node:18-alpine

# ---------- Set working directory ----------
WORKDIR /app

# ---------- Copy package files ----------
COPY package*.json ./

# ---------- Install dependencies ----------
RUN npm install --production

# ---------- Copy source code ----------
COPY . .

# ---------- Expose ports ----------
# REST API
EXPOSE 3001
# gRPC
EXPOSE 50051

# ---------- Start the service ----------
CMD ["npm", "start"]
