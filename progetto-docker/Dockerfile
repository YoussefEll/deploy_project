# Fase 1: Compilazione del codice (Build Stage)
FROM maven:3.9-eclipse-temurin-23-alpine AS build
WORKDIR /app

# Copia il pom.xml e scarica le dipendenze per sfruttare la cache di Docker
COPY pom.xml .
RUN mvn dependency:go-offline

# Copia il codice sorgente e compila il file .jar saltando i test
COPY src ./src
RUN mvn clean package -DskipTests

# Fase 2: Immagine finale super leggera (Run Stage)
FROM eclipse-temurin:23-jre-alpine
WORKDIR /app

# Copia il file .jar generato nella Fase 1
COPY --from=build /app/target/*.jar app.jar

# Espone la porta di Spring Boot
EXPOSE 8080

# Avvia l'applicazione
CMD ["java", "-jar", "app.jar"]
