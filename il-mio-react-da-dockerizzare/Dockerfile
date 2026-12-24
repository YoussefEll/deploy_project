# 1. Usa l'immagine ufficiale di Node.js come base
FROM node:24-alpine

# 2. Imposta la cartella di lavoro dentro il container
WORKDIR /app

# 3. Copia i file di configurazione delle dipendenze
COPY package*.json ./

# 4. Installa le dipendenze del progetto
RUN npm install

# 5. Copia tutto il resto del codice del progetto
COPY . .

# 6. Esponi la porta usata da Vite (di solito 5173)
EXPOSE 5173

# 7. Avvia l'applicazione in modalità sviluppo
CMD ["npm", "run", "dev", "--", "--host"]