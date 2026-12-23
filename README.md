# Claude JSON Extraction Lab

A TypeScript lab that validates structured support-ticket JSON generated manually with Claude.ai. No Anthropic API key is required.

## What is included
- JSON Schema defining the support-ticket contract.
- Five Claude-generated JSON responses (one per distinct intended ticket scenario).
- Defensive TypeScript parser.
- Five manually broken inputs.
- Test runner that checks all ten files and writes `results/test_log.md`.

## Schema
All four fields are required:
- `category`: `billing`, `delivery`, `account`, `technical`, or `other`.
- `priority`: `low`, `medium`, `high`, or `urgent`.
- `customer`: string.
- `summary`: string.

Unexpected fields are rejected.

## Run
Requires Node.js 18+.

```bash
npm install
npm test
```

The runner prints each result and generates `results/test_log.md`. It exits with a non-zero code if any expected outcome fails.

## Test cases
| Input | Expected |
|---|---|
| 5 Claude responses | Accept |
| Invalid JSON syntax | Reject |
| Missing required field | Reject |
| Wrong data type | Reject |
| Invalid enum value | Reject |
| Wrong summary type | Reject |

## Note about the supplied Claude response
The conversation contains a repeated account-login JSON response. This project includes the five distinct intended scenarios: delivery, billing, account, technical, and urgent delivery. The duplicate account response is excluded so the test set contains exactly five Claude responses.

## Scope
This is a local validation exercise, not a Claude-connected application. Claude.ai produces the sample JSON manually; TypeScript validates the saved responses. The JSON Schema is supplied as the formal contract; the parser performs equivalent runtime checks directly.

## Reading
[Anthropic Structured Outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
