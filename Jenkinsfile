pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Backend Build & Test') {
            steps {
                dir('progetto-docker') {
                    sh 'chmod +x mvnw && ./mvnw clean test'
                }
            }
        }
        stage('Frontend Build Check') {
            steps {
                dir('il-mio-react-da-dockerizzare') {
                    sh 'docker run --rm -v "$(pwd):/app" -w /app node:20-alpine sh -c "npm install && npm run build"'
                }
            }
        }
        stage('Docker Compose Deploy') {
            steps {
                sh 'docker compose up -d --build backend frontend'
            }
        }
    }
    post {
        always {
            cleanWs()
        }
    }
}
