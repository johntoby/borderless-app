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

## Publish with GitHub Actions

The workflow in `.github/workflows/docker-publish.yml` builds the image on pull requests and publishes it to Docker Hub on pushes to `main` and version tags. It publishes `latest`, the branch or version tag, and a commit-SHA tag.

Add a Docker Hub access token as the repository Actions secret `DOCKERHUB_TOKEN`. The workflow authenticates as `johntoby`; the token should have permission to push to the `johntoby/borderless-app` repository.

## Notes

- Saved verses are stored in the browser's local storage on the current device.
- Copy and share actions require a secure browser context (HTTPS or localhost); sharing uses the browser's native share sheet where available.
- The app uses the King James Version (KJV) verse text.
