# Newsletter

## Where emails go

The newsletter block on /home posts to `/api/subscribe`. The route checks the email, lowercases it and inserts it into the Supabase table `public.subscribers` with source `site`. Workflow drop signups go into the same table with source `workflow-drop`. The insert uses `SUPABASE_SERVICE_ROLE_KEY` on the server only. Row level security is on with no policies, so the public keys can't read the list.

The table is created by `supabase/subscribers.sql`. Run it once in the Supabase SQL editor.

A duplicate email returns 200 like a new one, so the form never reveals who is already on the list. Each IP gets five tries per ten minutes.

## How to export them

In the Supabase dashboard, open Table Editor, pick `subscribers` and click Export to CSV. Or run this in the SQL editor and download the result:

```sql
select email, source, created_at, confirmed_at
from public.subscribers
order by created_at;
```

## Sending

TODO: pick the sender (the service that sends the issues and handles confirmation and unsubscribe), then fill `confirmed_at` from its double opt-in.
