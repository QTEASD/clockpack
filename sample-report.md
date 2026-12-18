# Calendar check

Synthetic example with intentional mistakes. Each case links to the Knolo citation for its reference note.

3 of 7 cases need review.

| Case | Local input | Expected UTC | Returned UTC | Result |
|---|---|---|---|---|
| [skipday](proof/qr_049b579573094023985f5cc3.json.cite) | 2011-12-30T12:00 · Pacific/Apia | none | none | Pass |
| [fold](proof/qr_1444226025b04842a1e521fe.json.cite) | 2026-11-01T01:30 · America/New_York | 2026-11-01T05:30Z<br>2026-11-01T06:30Z | 2026-11-01T05:30Z<br>2026-11-01T06:30Z | Pass |
| [gap](proof/qr_46737a0788fa40acaa2cd846.json.cite) | 2026-03-08T02:30 · America/New_York | none | 2026-03-08T07:30Z | Review |
| [baseline](proof/qr_d0dd723f639d4cb8a23547c4.json.cite) | 2026-03-02T09:00 · America/New_York | 2026-03-02T14:00Z | 2026-03-02T14:00Z | Pass |
| [weekly](proof/qr_e3b2c55f92894889b69b31ee.json.cite) | 2026-03-09T09:00 · America/New_York | 2026-03-09T13:00Z | 2026-03-09T14:00Z | Review |
| [quarter](proof/qr_eb6f2510076a4f099241c900.json.cite) | 2026-01-01T00:05 · Asia/Kathmandu | 2025-12-31T18:20Z | 2025-12-31T18:20Z | Pass |
| [halfshift](proof/qr_febaf2ba474940fe894e6a3c.json.cite) | 2026-04-05T01:45 · Australia/Lord_Howe | 2026-04-04T14:45Z<br>2026-04-04T15:15Z | 2026-04-04T14:45Z | Review |
