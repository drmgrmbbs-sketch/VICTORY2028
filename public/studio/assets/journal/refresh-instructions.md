# Daily Journal — Victory 2028

Update only the shared Daily Journal. Preserve the current private audience, study records, existing dated editions, branding and site source. Do not republish for routine refreshes.

1. Read Sites get_site for project appgprj_6ac253f82b5881918735ccb380906873. Confirm the selected account remains the sole allowed owner, with no groups or external visitors.
2. Obtain the service-access credential from that fresh response in memory. Never print or save it. Send it only to this Site as `OAI-Sites-Authorization: Bearer <token>`.
3. POST `/api/daily-journal` with no payload. The server fills missing IST daily editions from 17 October 2026 through today, using its fixed sourced quote and Thirukkural collection and original ethics cases. Existing editions are never replaced. Quotes stop when the collection is exhausted rather than repeat. History is sourced from the linked Wikipedia On This Day feed, saved with source URLs, and retried if unavailable.
4. GET `/api/daily-journal` and confirm today's IST date exists with its Thirukkural and ethics case. Confirm its quote exists unless `quoteStatus` is `collection-finished`. If history remains pending, retain existing entries and retry in the next run. Never invent an event or replace unavailable content with guesses.
5. The Journal distinguishes a daily edition from a reading actually opened on Castle; do not claim an unopened edition was displayed.

Do not notify for successful routine archiving. Notify only of persistent save/readback failures or exhaustion of the verified quote collection requiring more sourced material. Keep this separate from the India governments update.
