# Demo image for Xray Base Image Detection and Smart Remediation.
# The base is deliberately an older tag. It is passed in as BASE_IMAGE and pulled
# through Artifactory so Xray scans it on the same platform as the application image.
ARG BASE_IMAGE
FROM ${BASE_IMAGE}

# Image labels: Artifactory may surface these as docker.label.* properties.
LABEL owner="app-team"

WORKDIR /app

# Application layers: dependencies were installed through Artifactory (Curation applies)
COPY app/package.json ./
COPY app/node_modules ./node_modules
COPY app/server.js ./

CMD ["node", "server.js"]
