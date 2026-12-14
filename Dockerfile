# Imagen base con Node.js (version ligera)
FROM node:22-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias e instalarlas (solo produccion)
COPY package*.json ./
RUN npm ci --omit=dev

# Copiar el codigo de la aplicacion
COPY app.js server.js ./

# Puerto de la aplicacion
EXPOSE 3000

# Comando para iniciar la aplicacion
CMD ["node", "server.js"]