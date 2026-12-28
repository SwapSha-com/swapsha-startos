# SwapSha backend (boltzd) and its Rust sidecar (boltzr), built from the
# swapsha-backend submodule. Follows swapsha-backend/docker/boltz/Dockerfile,
# with these differences for the package:
# - the source is the submodule, copied in, not cloned;
# - no git runs inside the build (.dockerignore keeps .git out); the commit
#   arrives as SWAPSHA_COMMIT, which parseGitCommit.js (backend) and
#   boltzr's get_version (sidecar, patch 0050) read; the two must match;
# - only the backend's two Rust binaries are built;
# - the Postgres client matches the Postgres 17 server the package runs;
# - the base images and the Rust toolchain are pinned by digest (third review,
#   K4), so a build cannot pick up another image under the same name.
#   UPDATING.md says how to move them. What apt installs is not pinned: it is
#   signed by Debian and PostgreSQL, and brings their security fixes.

ARG NODE_IMAGE=node:24-bookworm-slim@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202
# Rust 1.100.1
ARG RUST_IMAGE=rust:slim-bookworm@sha256:47145dcd375f5f2a29b245a79009b5a341c6001cf42e9bff5f5e5ab9f4abf16a

FROM ${RUST_IMAGE} AS rust

FROM ${NODE_IMAGE} AS builder

RUN apt-get update && apt-get -y upgrade && apt-get -y install \
    ca-certificates \
    curl \
    g++ \
    gcc \
    git \
    gnupg2 \
    libc-dev \
    libssl-dev \
    libzmq3-dev \
    lsb-release \
    make \
    pkg-config \
    protobuf-compiler \
    python3 \
    python3-dev \
    rsync \
    wget

RUN wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | gpg --dearmor -o /usr/share/keyrings/postgres.gpg && \
    sh -c 'echo "deb [signed-by=/usr/share/keyrings/postgres.gpg] http://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list' && \
    apt-get update && \
    apt-get -y install libpq-dev

# The compiler from the official Rust image, in the places it expects
COPY --from=rust /usr/local/rustup /usr/local/rustup
COPY --from=rust /usr/local/cargo /usr/local/cargo
ENV RUSTUP_HOME=/usr/local/rustup CARGO_HOME=/usr/local/cargo
ENV PATH="/usr/local/cargo/bin:${PATH}"

WORKDIR /boltz-backend
COPY swapsha-backend/ .

ARG SWAPSHA_COMMIT=
ENV SWAPSHA_COMMIT=${SWAPSHA_COMMIT}

# boltz-core is SwapSha's fork (swapsha-core). package-lock.json takes it
# from a GitHub release file; the same file is kept in vendor/ and put into
# npm's cache here, where npm ci finds it by the lock file's checksum. So the
# build does not depend on that download (on Dec 12 it answered 404).
COPY vendor/ /tmp/vendor/
RUN npm cache add /tmp/vendor/boltz-core-5.0.0-swapsha.2.tgz

RUN npm ci
# --locked: only the versions in Cargo.lock, or no build
RUN cargo build --locked --release -p boltzr -p boltzr-cli
RUN npm run compile:typescript

# The final image needs no dev dependencies
RUN rm -rf node_modules && npm ci --omit dev

FROM ${NODE_IMAGE} AS final

RUN apt-get update && apt-get -y upgrade && \
    apt-get -y install gnupg2 wget lsb-release zstd && \
    wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | gpg --dearmor -o /usr/share/keyrings/postgres.gpg && \
    sh -c 'echo "deb [signed-by=/usr/share/keyrings/postgres.gpg] http://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list' && \
    apt-get update && \
    apt-get -y install postgresql-client-17 postgresql-client-common && \
    apt-get clean all && rm -rf /var/lib/apt/lists/*

WORKDIR /boltz-backend
COPY --from=builder /boltz-backend/bin ./bin
COPY --from=builder /boltz-backend/dist ./dist
COPY --from=builder /boltz-backend/node_modules ./node_modules
COPY --from=builder /boltz-backend/target/release/boltzr ./target/release/boltzr
COPY --from=builder /boltz-backend/target/release/boltzr-cli ./target/release/boltzr-cli

ENV NODE_ENV=production
ENV PATH="${PATH}:/boltz-backend/bin:/boltz-backend/target/release"

ENTRYPOINT ["node", "--trace-deprecation", "/boltz-backend/bin/boltzd"]
