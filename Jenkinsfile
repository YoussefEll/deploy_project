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
        stage('Build & Deploy Containers') {
            steps {
                sh 'docker-compose up -d --build backend frontend'
            }
        }
    }
    post {
        always {
            cleanWs()
        }
    }
}
