FROM node:22-alpine
WORKDIR /srv
ENV NODE_ENV=production PORT=3000 DATA_DIR=/data
COPY package.json ./
COPY app ./app
COPY server ./server
RUN mkdir /data && chown node:node /data
USER node
VOLUME /data
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=4s --start-period=10s --retries=6 CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server/server.js"]
