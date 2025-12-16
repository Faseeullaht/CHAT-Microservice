FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install deps
RUN npm install --production

# Copy source code
COPY . .

# Expose chat service port
EXPOSE 3002

# Start service
CMD ["npm", "start"]
