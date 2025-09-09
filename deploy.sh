#!/bin/bash

# OpenShift Deployment Script for Control de Cambios
# This script deploys the WO Tracker application components to OpenShift

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default values
NAMESPACE=""
DEPLOY_ALL=true
DEPLOY_FRONTEND=false
DEPLOY_BACKEND=false
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOY_DIR="${SCRIPT_DIR}/deploy"

# Function to show usage
show_usage() {
    echo "Usage: $0 -n <namespace> [-a|-f|-b] [-h]"
    echo ""
    echo "Options:"
    echo "  -n <namespace>  Target namespace (required)"
    echo "  -a              Deploy all components (default)"
    echo "  -f              Deploy frontend only"
    echo "  -b              Deploy backend only"
    echo "  -h              Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 -n apposs                    # Deploy all components to 'apposs' namespace"
    echo "  $0 -n apposs -f                # Deploy only frontend to 'apposs' namespace"
    echo "  $0 -n prod-env -b              # Deploy only backend to 'prod-env' namespace"
    echo "  $0 -n test-ns -a               # Deploy all components to 'test-ns' namespace"
}

# Function to log messages
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')] INFO:${NC} $1"
}

# Function to log success messages
log_success() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] SUCCESS:${NC} $1"
}

# Function to log warning messages
log_warning() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1"
}

# Function to log error messages
log_error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1"
}

# Function to check prerequisites
check_prerequisites() {
    log "Checking prerequisites..."
    
    # Check if oc CLI is installed
    if ! command -v oc &> /dev/null; then
        log_error "OpenShift CLI 'oc' is not installed or not in PATH"
        exit 1
    fi
    
    # Check if logged into OpenShift
    if ! oc whoami &> /dev/null; then
        log_error "Not logged into OpenShift. Please run 'oc login' first"
        exit 1
    fi
    
    # Check if deploy directory exists
    if [ ! -d "$DEPLOY_DIR" ]; then
        log_error "Deploy directory not found: $DEPLOY_DIR"
        exit 1
    fi
    
    log_success "Prerequisites check passed"
}

# Function to check if namespace exists
check_namespace() {
    log "Checking if namespace '$NAMESPACE' exists..."
    
    if ! oc get namespace "$NAMESPACE" &> /dev/null; then
        log_error "Namespace '$NAMESPACE' does not exist"
        log "Available namespaces:"
        oc get namespaces --no-headers -o custom-columns=NAME:.metadata.name | grep -v "^kube-" | head -10
        exit 1
    fi
    
    # Switch to the target namespace
    oc project "$NAMESPACE"
    log_success "Using namespace: $NAMESPACE"
}

# Function to deploy ConfigMap
deploy_configmap() {
    log "Deploying ConfigMap..."
    
    # Update namespace in ConfigMap
    sed "s/namespace: .*/namespace: $NAMESPACE/" "$DEPLOY_DIR/configmap.yaml" | oc apply -f -
    
    log_success "ConfigMap deployed"
}

# Function to deploy backend
deploy_backend() {
    log "Deploying backend components..."
    
    # Deploy backend deployment
    sed "s/namespace: .*/namespace: $NAMESPACE/" "$DEPLOY_DIR/backend-deployment.yaml" | oc apply -f -
    
    # Deploy backend service
    sed "s/namespace: .*/namespace: $NAMESPACE/" "$DEPLOY_DIR/backend-service.yaml" | oc apply -f -
    
    log_success "Backend components deployed"
}

# Function to deploy frontend
deploy_frontend() {
    log "Deploying frontend components..."
    
    # Deploy frontend deployment
    sed "s/namespace: .*/namespace: $NAMESPACE/" "$DEPLOY_DIR/frontend-deployment.yaml" | oc apply -f -
    
    # Deploy frontend service
    sed "s/namespace: .*/namespace: $NAMESPACE/" "$DEPLOY_DIR/frontend-service.yaml" | oc apply -f -
    
    log_success "Frontend components deployed"
}

# Function to deploy routes
deploy_routes() {
    log "Deploying OpenShift routes..."
    
    # Deploy routes
    sed "s/namespace: .*/namespace: $NAMESPACE/" "$DEPLOY_DIR/route.yaml" | oc apply -f -
    
    log_success "Routes deployed"
}

# Function to wait for deployments
wait_for_deployments() {
    local components=("$@")
    
    for component in "${components[@]}"; do
        log "Waiting for $component deployment to be ready..."
        
        if oc rollout status deployment/"$component" --timeout=300s; then
            log_success "$component deployment is ready"
        else
            log_warning "$component deployment may not be fully ready"
        fi
    done
}

# Function to show deployment status
show_status() {
    log "Deployment Status:"
    echo ""
    
    # Show pods
    echo -e "${BLUE}Pods:${NC}"
    oc get pods -l app.kubernetes.io/name=wo-tracker -o wide
    echo ""
    
    # Show services
    echo -e "${BLUE}Services:${NC}"
    oc get services -l app.kubernetes.io/name=wo-tracker
    echo ""
    
    # Show routes
    echo -e "${BLUE}Routes:${NC}"
    oc get routes -l app.kubernetes.io/name=wo-tracker
    echo ""
    
    # Show application URLs
    echo -e "${GREEN}Application URLs:${NC}"
    FRONTEND_URL=$(oc get route apposs-frontend-route -o jsonpath='{.spec.host}' 2>/dev/null || echo "Route not found")
    BACKEND_URL=$(oc get route apposs-backend-route -o jsonpath='{.spec.host}' 2>/dev/null || echo "Route not found")
    
    if [ "$FRONTEND_URL" != "Route not found" ]; then
        echo -e "Frontend: ${BLUE}https://$FRONTEND_URL${NC}"
    fi
    
    if [ "$BACKEND_URL" != "Route not found" ]; then
        echo -e "Backend API: ${BLUE}https://$BACKEND_URL${NC}"
    fi
}

# Function to handle deployment errors
handle_error() {
    log_error "Deployment failed. Checking for issues..."
    
    # Show recent events
    echo -e "${RED}Recent Events:${NC}"
    oc get events --sort-by='.lastTimestamp' --field-selector type=Warning | tail -5
    
    # Show pod status
    echo -e "${RED}Pod Status:${NC}"
    oc get pods -l app.kubernetes.io/name=wo-tracker
    
    exit 1
}

# Parse command line arguments
while getopts "n:afbh" opt; do
    case $opt in
        n)
            NAMESPACE="$OPTARG"
            ;;
        a)
            DEPLOY_ALL=true
            DEPLOY_FRONTEND=false
            DEPLOY_BACKEND=false
            ;;
        f)
            DEPLOY_ALL=false
            DEPLOY_FRONTEND=true
            DEPLOY_BACKEND=false
            ;;
        b)
            DEPLOY_ALL=false
            DEPLOY_FRONTEND=false
            DEPLOY_BACKEND=true
            ;;
        h)
            show_usage
            exit 0
            ;;
        \?)
            log_error "Invalid option: -$OPTARG"
            show_usage
            exit 1
            ;;
        :)
            log_error "Option -$OPTARG requires an argument"
            show_usage
            exit 1
            ;;
    esac
done

# Validate required parameters
if [ -z "$NAMESPACE" ]; then
    log_error "Namespace is required"
    show_usage
    exit 1
fi

# Set error handler
trap 'handle_error' ERR

# Main deployment flow
main() {
    echo -e "${GREEN}============================================${NC}"
    echo -e "${GREEN}  Control de Cambios - OpenShift Deploy${NC}"
    echo -e "${GREEN}============================================${NC}"
    echo ""
    
    log "Starting deployment to namespace: $NAMESPACE"
    
    # Check prerequisites
    check_prerequisites
    
    # Check namespace
    check_namespace
    
    # Deploy ConfigMap (always needed)
    deploy_configmap
    
    # Determine what to deploy
    components_to_wait=()
    
    if [ "$DEPLOY_ALL" = true ]; then
        deploy_backend
        deploy_frontend
        deploy_routes
        components_to_wait=("apposs-backend" "apposs-frontend")
        
    elif [ "$DEPLOY_BACKEND" = true ]; then
        deploy_backend
        if [ "$DEPLOY_FRONTEND" = false ]; then
            # Only deploy backend route
            log "Deploying backend route..."
            oc apply -f - <<EOF
apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: apposs-backend-route
  namespace: $NAMESPACE
  labels:
    app.kubernetes.io/name: wo-tracker
    component: backend
spec:
  path: /api
  to:
    kind: Service
    name: apposs-backend
    weight: 100
  port:
    targetPort: http
  wildcardPolicy: None
EOF
        fi
        components_to_wait=("apposs-backend")
        
    elif [ "$DEPLOY_FRONTEND" = true ]; then
        deploy_frontend
        if [ "$DEPLOY_BACKEND" = false ]; then
            # Only deploy frontend route
            log "Deploying frontend route..."
            oc apply -f - <<EOF
apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: apposs-frontend-route
  namespace: $NAMESPACE
  labels:
    app.kubernetes.io/name: wo-tracker
    component: frontend
spec:
  to:
    kind: Service
    name: apposs-frontend
    weight: 100
  port:
    targetPort: http
  wildcardPolicy: None
EOF
        fi
        components_to_wait=("apposs-frontend")
    fi
    
    # Wait for deployments to be ready
    if [ ${#components_to_wait[@]} -gt 0 ]; then
        wait_for_deployments "${components_to_wait[@]}"
    fi
    
    # Show final status
    show_status
    
    echo ""
    log_success "Deployment completed successfully!"
    echo -e "${GREEN}============================================${NC}"
}

# Run main function
main "$@"