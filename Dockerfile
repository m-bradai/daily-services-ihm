
FROM node:18-alpine AS builder
WORKDIR /app
# Copy package.json and package-lock.json first for better caching
COPY package.json package-lock.json ./
# Install dependencies cleanly
RUN npm install
# Copy the rest of the source code
COPY . .
# Build Angular app in production mode
RUN npm run build --prod
#FROM nginx:1.25-alpine
RUN apk add --no-cache bash
#RUN rm -rf /usr/share/nginx/html/*
#COPY --from=builder /app/dist/daily-services-ihm /usr/share/nginx/html
#EXPOSE 80
#CMD ["nginx", "-g", "daemon off;"]
# Install Angular CLI globally
RUN npm install -g @angular/cli
# Expose Angular dev server port
EXPOSE 4200
# Run Angular app in dev mode
CMD ["ng", "serve", "--host", "0.0.0.0"]
