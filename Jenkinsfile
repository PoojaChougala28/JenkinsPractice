pipeline {
    agent any

    stages {

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Execute Tests') {
            steps {
                bat 'npx playwright test tests/demo1.spec.js'
            }
        }
    }
}