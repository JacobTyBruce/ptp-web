FROM mcr.microsoft.com/devcontainers/go:1.24

# Install Node.js 22.x
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && npm install -g npm@10.9.2 \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*
