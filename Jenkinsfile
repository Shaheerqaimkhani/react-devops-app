pipeline {
    agent any

    environment {
        // CHANGE THIS to your Docker Hub username
        DOCKERHUB_USER = 'shaheerqaimkhani'
        IMAGE_NAME     = "${DOCKERHUB_USER}/react-devops-app"
        IMAGE_TAG      = "${BUILD_NUMBER}"
        CONTAINER_NAME = 'react-app-live'
        APP_PORT       = '3000'
    }

    // SCM polling: Jenkins checks GitHub every 2 minutes for new commits
    triggers {
        pollSCM('H/2 * * * *')
    }

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Install & Test') {
            agent {
                docker {
                    image 'node:20-alpine'
                    reuseNode true
                }
            }
            environment {
                npm_config_cache = "${WORKSPACE}/.npm"
            }
            steps {
                sh 'npm ci'
                // Quality gate: if any test fails, this step fails and the pipeline stops here
                sh 'npm run test:ci'
            }
            post {
                always {
                    junit allowEmptyResults: false, testResults: 'test-results/junit.xml'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:$IMAGE_TAG -t $IMAGE_NAME:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                                                  usernameVariable: 'DH_USER',
                                                  passwordVariable: 'DH_PASS')]) {
                    sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
                    sh 'docker push $IMAGE_NAME:$IMAGE_TAG'
                    sh 'docker push $IMAGE_NAME:latest'
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f $CONTAINER_NAME || true
                    docker run -d --name $CONTAINER_NAME -p $APP_PORT:80 --restart unless-stopped $IMAGE_NAME:$IMAGE_TAG
                    sleep 3
                    curl -sf http://localhost:$APP_PORT > /dev/null && echo "App is live on port $APP_PORT"
                '''
            }
        }
    }

    post {
        success {
            echo "SUCCESS: ${IMAGE_NAME}:${IMAGE_TAG} deployed at http://<server-ip>:${APP_PORT}"
        }
        failure {
            echo 'FAILED: check the stage that turned red. Failing tests block the build and deploy.'
        }
        always {
            sh 'docker logout || true'
        }
    }
}
