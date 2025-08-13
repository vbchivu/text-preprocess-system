# frontend/Dockerfile

# --- Stage 1: Build the React App ---
# Use the official Node.js image (Alpine version for smaller size) as the builder environment.
FROM node:20-alpine as builder

# Set the working directory inside the container.
WORKDIR /app

# Copy package.json and lock files to leverage Docker caching.
COPY package*.json ./

# Install project dependencies.
RUN npm install

# Copy the rest of the application source code.
COPY . .

# Build the production-ready static files. The output will be in the /app/dist directory.
RUN npm run build

# --- Stage 2: Serve the App with Nginx ---
# Use a lightweight Nginx image to serve the static files. This results in a much smaller final image.
FROM nginx:1.27-alpine

# Copy the built static files from the 'builder' stage to Nginx's web server directory.
COPY --from=builder /app/dist /usr/share/nginx/html

# Nginx will automatically serve the index.html file from this directory.
# The container will expose port 80 by default.
