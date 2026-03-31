#  DevOps Deployment Dashboard

This project started as a simple idea instead of just deploying an app, I wanted to understand how real systems track and manage deployments.

So I built a backend API and then gradually turned it into a full DevOps project.

---

##  What this project does

This is a backend API where you can:

- Add deployments (version, status, environment)
- Update deployment status
- View deployment history

It simulates how deployments are tracked in real world systems.

---

##  Tech Stack

- Node.js (backend)
- Express
- Docker
- GitHub Actions (CI/CD)
- Kubernetes (Minikube)

---

##  How the project evolved

I didn’t build everything at once. I improved it step by step.

---

### 1. Backend API

Started with a simple Express server:

- POST → add deployment  
- GET → fetch deployments  
- PUT → update status  

---

### 2. Project Structure

Refactored the code into:

- routes  
- controllers  

This made it look like a real backend project instead of a single file.

---

### 3. Docker

Created a Dockerfile and containerized the app.

Now it can run anywhere without setup issues.

---

### 4. CI/CD Pipeline

Used GitHub Actions to automate:

- Build Docker image  
- Push image to Docker Hub  

So every push automatically builds the app.

---

### 5. Kubernetes Deployment

Deployed the app using:

- Deployment (multiple pods)
- Service (exposed app)

This made the app scalable.

---

### 6. Ingress

Configured Ingress to route traffic using a domain like setup instead of using IP + port.

---

### 7. ConfigMap

Moved configuration outside the code so it can be changed without rebuilding the app.

---

### 8. Secrets

Handled sensitive data (like passwords) securely using Kubernetes Secrets.

---

