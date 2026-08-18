# Embedding CLI Demo

Minimal TypeScript CLI that embedds text through an existing Azure OpenAI
deployment using the official `openai` package and
prints the returned embedding vector.

## Setup

### Install dependencies

```bash
[npm/pnpm/yarn/bun] install
```
### Configure environment
Copy the env example

```bash
cp .env.example .env
```

Put the Azure OpenAI API key into `.env`:

```env
OPENAI_API_KEY=your-azure-openai-api-key
OPENAI_BASE_URL=your-ada-base-url
OPENAI_API_VERSION=your-api-version
OPENAI_EMBEDDING_MODEL=your-openai-embedding-model
```

## Run

```bash
[npm/npm/yarn/bun] run embed "hello world"
```

The program prints only the embedding vector, for example:

```text
[ -0.0123, 0.0045, ... ]
```
