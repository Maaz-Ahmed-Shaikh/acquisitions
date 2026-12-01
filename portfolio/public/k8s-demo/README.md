# Kubernetes Demo Architecture

> **Demo architecture** documented for this portfolio — not a standalone public product repository.

This walkthrough shows how a small containerized API can run on Minikube with replicas and health probes. Use it as an interview talking track or local lab.

## Goals

- Run a containerized HTTP API on Minikube
- Scale with multiple replicas
- Prove liveness and readiness probe behavior
- Understand rolling updates

## Suggested layout

```text
k8s-demo/
  Dockerfile
  app/                 # tiny Node or Go HTTP server
  k8s/
    deployment.yaml
    service.yaml
```

## Example Deployment (conceptual)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: demo-api
  template:
    metadata:
      labels:
        app: demo-api
    spec:
      containers:
        - name: api
          image: demo-api:local
          ports:
            - containerPort: 3000
          readinessProbe:
            httpGet:
              path: /healthz
              port: 3000
            initialDelaySeconds: 3
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /livez
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 10
```

## Local flow

1. Build the image and load it into Minikube (`minikube image load` or a local registry).
2. Apply Deployment + Service manifests.
3. Scale: `kubectl scale deploy/demo-api --replicas=3`
4. Break readiness temporarily and watch traffic drain from the bad pod.
5. Roll an image update and observe `kubectl rollout status`.

## Talking points

- Readiness ≠ liveness: ready controls traffic; live controls restarts.
- Replicas buy capacity and fault tolerance, not free correctness.
- GitOps / CI would replace manual apply in a real pipeline (see Wanderlust / Acquisitions projects).
