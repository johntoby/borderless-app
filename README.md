# Borderless

A calm, responsive Bible-verse companion for the browser. Browse a hand-picked collection of King James Version verses, explore by feeling, save verses in your browser, and copy or share a favorite.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. No build step or package installation is required.

## Run with Docker

```sh
docker build -t johntoby/borderless-app .
docker run --rm -p 8080:8080 johntoby/borderless-app
```

Then visit [http://localhost:8080](http://localhost:8080).

## Test and deploy with GitHub Actions

The workflow in `.github/workflows/docker-publish.yml` runs unit tests, checks the Docker configuration and built image for security issues, and runs an HTTP integration test against the container. Pull requests run these checks and build the image without publishing it. Pushes to `main` and version tags publish `latest` (on `main`), the branch or version tag, and a commit-SHA tag to Docker Hub, then deploy that exact image to EC2.

Configure these repository Actions secrets:

- `DOCKERHUB_TOKEN`: Docker Hub access token with push permission for `johntoby/borderless-app` (and pull permission for deployment).
- `EC2_HOST`: Public DNS name or IP address of the EC2 instance.
- `EC2_USER`: SSH user on the instance.
- `EC2_SSH_KEY`: Private SSH key matching a public key authorized for that user.

The EC2 instance must have Docker installed, be reachable over SSH from the GitHub Actions runner, and allow inbound TCP port 80 for app traffic. Avoid opening SSH to the whole internet; use a self-hosted runner in your VPC or restrict access to GitHub Actions runner IP ranges.

Unit tests can also be run locally with `node --test tests/quotes.test.cjs`. The container integration check is run in CI after the image is built.

## Notes

- Saved verses are stored in the browser's local storage on the current device.
- Copy and share actions require a secure browser context (HTTPS or localhost); sharing uses the browser's native share sheet where available.
- The app uses the King James Version (KJV) verse text.
