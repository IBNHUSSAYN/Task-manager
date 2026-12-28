#defined the base image of build
FROM node:22-alpine 

#set working directory
WORKDIR /app

#copy and install production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

#copy application files
COPY server.js ./
COPY public ./public
COPY db ./db

#set default runtime environment variable 
ENV NODE_ENV=production
ENV PORT=3000

#set the listen port of the container
EXPOSE 3000

#Run as a non-root user, node: this is default user provided 
#by offical not image
USER node

CMD ["node","server.js"]