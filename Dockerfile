# Stage 1 — compile the Kotlin fat jar
FROM gradle:8.10-jdk21 AS kotlin-build

WORKDIR /app

COPY solvers/kt_solver.kt ./solvers/
COPY editions/2025 ./editions/2025

WORKDIR /app/editions/2025

RUN chmod +x gradlew \
    && ./gradlew shadowJar --no-daemon


# Stage 2 — Node.js runtime
FROM node:24-trixie-slim AS node-runtime


# Stage 3 — Python + JRE + Node.js runtime
FROM python:3.12-slim-trixie

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        openjdk-21-jre-headless \
        libstdc++6 \
    && rm -rf /var/lib/apt/lists/*

COPY --from=node-runtime \
    /usr/local/bin/node /usr/local/bin/node

WORKDIR /app

COPY webserver/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY webserver ./webserver
COPY editions ./editions
COPY solvers ./solvers

COPY --from=kotlin-build \
    /app/editions/2025/build/libs/aoc-solver.jar \
    ./editions/2025/build/libs/aoc-solver.jar

WORKDIR /app/webserver

ENV PORT=10000

EXPOSE 10000

CMD ["gunicorn", "-b", "0.0.0.0:10000", "app:aoc_webserver"]