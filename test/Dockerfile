# Step 1: Use a Node.js base image
FROM node:18-alpine

# Step 2: Create a directory inside the container for your code
WORKDIR /usr/src/app

# Step 3: Copy package files first (helps with caching)
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy the rest of your application code
COPY . .


# Step 7: Expose the port NestJS runs on
EXPOSE 3000

# Step 8: Command to run the app
CMD ["npm", "run", "start:dev"]