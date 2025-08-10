# News Aggregator Microservices

A scalable news aggregation system built with Flask microservices, Docker, and Kubernetes.

## Quick Start

### Docker Deployment (Development)
```bash
docker-compose up --build
```

### Kubernetes Deployment (Production)
```bash
minikube start
kubectl apply -f kubernetes/
```

## Access Points
- **Frontend Dashboard**: http://localhost:8080
- **Article Service**: http://localhost:5001
- **User Service**: http://localhost:5002  
- **Comment Service**: http://localhost:5003

## Services
- **Article Service**: CRUD operations for news articles
- **User Service**: User management and authentication
- **Comment Service**: Comment system for articles

## Technology Stack
- Backend: Flask, PostgreSQL, SQLAlchemy
- Containerization: Docker, Docker Compose
- Orchestration: Kubernetes, Minikube
- Frontend: HTML5, CSS3, JavaScript

For detailed documentation, see `PROJECT_DOCUMENTATION.md`
