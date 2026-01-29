# OpenCause HyperIndex Indexer

An [Envio HyperIndex](https://docs.envio.dev) indexer for the OpenCause campaign vault contracts.

## Overview

This indexer tracks:
- **VaultCreated** - When new campaign vaults are created via the factory
- **DonationReceived** - Donations made to campaign vaults
- **WithdrawalExecuted** - Withdrawals from campaign vaults

This is a boilerplate indexer that saves raw event data. Handler logic can be extended to build more complex entities like aggregated campaign stats.

## Quick Start

1. Get a HyperSync API key from https://envio.dev/app/api-tokens

2. Install dependencies:
```bash
pnpm i
```

3. Generate code:
```bash
pnpm codegen
```

4. Run the indexer:
```bash
pnpm dev
```

Visit http://localhost:8080 for the GraphQL Playground (password: `testing`).

## Configuration

Update `config.yaml` with the actual CampaignVaultFactory contract address before running.

## Pre-requisites

- [Node.js v22+ (v24 recommended)](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/)
