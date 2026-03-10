FROM node:18-alpine
WORKDIR /app
# Because 'context' is ./backend, Docker is already INSIDE that folder.
# So we copy package.json from the current folder (.) to the container (./)
COPY package.json ./ 
RUN npm install
COPY . .
CMD ["npm", "start"]
