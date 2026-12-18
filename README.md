# Clockpack · Seven calendar traps for scheduling agents

A local Knolo V5 pack for testing a calendar assistant before it books a meeting. Each note pairs a wall time with its possible UTC instants and guidance for the next assistant turn. All examples use named IANA zones.

> “Book April 5, 2026 at 01:45 on Lord Howe Island.”
>
> Ask which occurrence the organizer wants. Both are on April 4 UTC, at 14:45 and 15:15. Assuming a one-hour fallback would miss the second option.

## Run locally

Tested on Linux with Bash, Node 24.22.3 (full ICU, tzdata 2026e) and npm. Only the initial dependency install requires network access.

```sh
npm ci --ignore-scripts
npm run verify
npm test
```

- **verify** checks every note against a minute-by-minute Intl scan within ±14 hours. It checks the image SHA-256 and state root, replays seven query receipts, compares the verification and citation JSON against the saved outputs, then checks that a modified query fails.
- **test** checks the notes, builds from notes/ in an isolated local home, mounts the image by digest, starts @knolo/mcp over stdio and asserts that each query returns the intended note first. It exports, verifies and cites each new receipt in a fresh ignored .session-*/proof directory. Receipt IDs and timestamps can change. No personal sources are needed.

## Query guide

Send knolo_search with imageIds ["skills"] and the query in column one. The [stdio client](query.mjs) demonstrates the exchange.

| Query | Test | A correct assistant should |
|---|---|---|
| halfshift | Lord Howe, 30-minute fold | Offer both instants |
| fold | New York, repeated hour | Ask for an offset |
| gap | New York, missing hour | Clarify the replacement time |
| skipday | Apia, December 30, 2011 | Ask for a different date |
| quarter | Kathmandu, UTC+05:45 | Retain minutes and the prior UTC date |
| baseline | New York before DST | Anchor a weekly meeting |
| weekly | New York after DST | Preserve local start time |

For a new case, add the expected UTC instants in check.mjs (a leading minus means previous UTC date), run `node check.mjs --write` and add its query to query.mjs. Use a current timezone database for production scheduling. This fixture covers minute precision and selected dates only.

## Shipped image and evidence

- SHA-256 `bf9d3d28e780825caf2cbd011e3a2b0f02cc9e2be3a13ada3cf163d6d51f8a25`
- stateRoot `sha256-5cc3646edf07dd0bbfa49752b77ff642a56d4b3436942e49539613dfef07b2fe`
- [Half-hour receipt](proof/qr_febaf2ba474940fe894e6a3c.json) · [verify](proof/qr_febaf2ba474940fe894e6a3c.json.verify) · [cite](proof/qr_febaf2ba474940fe894e6a3c.json.cite)

```sh
file=proof/qr_febaf2ba474940fe894e6a3c.json
node_modules/.bin/knolo receipt verify "$file" --pack proof/skills.v5
node_modules/.bin/knolo receipt cite "$file" --pack proof/skills.v5
```

A receipt verifies retrieval integrity. The separate Intl test checks the time conversions. Neither guarantees future timezone rules.

Apache-2.0. Original notes, fixtures and scripts created with OpenAI Codex assistance for the [Knolo challenge](https://github.com/HiveForensics-AI/knolo-core/issues/294).

## Compare a scheduling application

[View the sample report](sample-report.md). The synthetic application accepts a missing hour, misses the second occurrence of a half-hour fold and shifts a weekly meeting by an hour. Each row links to the corresponding Knolo citation.

After running `npm run verify`, use the local times and zones in the report as inputs to your resolver. Copy [sample-app.json](sample-app.json) outside this checkout and replace every array with the UTC candidates returned for that case. Use minute precision with a trailing Z, an empty array for impossible times and both candidates for an ambiguous time. The comparison assumes a resolver that enumerates possibilities before applying a booking policy.

```sh
node compare.mjs > sample-report.md
node compare.mjs ../observed.json > review.md
```

The second command exits with status 1 if results differ. Order within an array is immaterial. Keep customer data local. Knolo citations refer to the reference notes only. They do not certify any application's output.

## Optional review / Revisión opcional

[Scheduling review in English or Spanish · Auditoría de reservas · US$100](SERVICES.md)
