pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    options {
        skipDefaultCheckout(true)
        timestamps()
    }

    parameters {
        booleanParam(
            name: 'RUN_API_TESTS',
            defaultValue: false,
            description: 'Run ReqRes API tests (requires the reqres-api-key Jenkins credential)'
        )
    }

    environment {
        CI = 'true'
        REQRES_BASE_URL = 'https://reqres.in/api'
        PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'test-results/junit.xml'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                    } else {
                        bat 'npm ci'
                    }
                }
            }
        }

        stage('Install Playwright Chromium') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npx playwright install --with-deps chromium'
                    } else {
                        bat 'npx playwright install chromium'
                    }
                }
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    def testFiles = [
                        'tests/OrangeHRMBTN.spec.ts',
                        'tests/OrangeHRMDashboard.spec.ts',
                        'tests/OrangeHRMFlow.spec.ts',
                        'tests/OrangeHRMHomeFunFlow.spec.ts',
                        'tests/OrangeHRMHomeFunFlowButtonFlow.spec.ts',
                        'tests/OrangeHRMHomeFunFlowButtonValidation.spec.ts',
                        'tests/PIM_Module_Complete.spec.ts'
                    ]

                    if (params.RUN_API_TESTS) {
                        testFiles << 'tests/reqresApi.spec.ts'
                    }

                    def testCommand = 'npx playwright test ' + testFiles.join(' ') +
                        ' --project=chromium --reporter=line,junit,html --workers=1'

                    if (params.RUN_API_TESTS) {
                        withCredentials([
                            string(credentialsId: 'reqres-api-key', variable: 'REQRES_API_KEY')
                        ]) {
                            if (isUnix()) {
                                sh testCommand
                            } else {
                                bat testCommand
                            }
                        }
                    } else {
                        echo 'RUN_API_TESTS is false; running UI tests only. Set it to true to include ReqRes API tests.'
                        if (isUnix()) {
                            sh testCommand
                        } else {
                            bat testCommand
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            junit testResults: 'test-results/junit.xml', allowEmptyResults: true
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
        success {
            echo 'Playwright UI and API pipeline completed successfully'
        }
        failure {
            echo 'Playwright UI and API pipeline failed'
        }
    }
}
