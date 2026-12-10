# Sharmilaleafware

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-c33lpasl)

## View live orders locally (read-only)

To display production orders in the local admin without allowing local changes to production:

1. Create a MongoDB database user with `read` access to the production database.
2. Add its connection URI to the ignored local `.env` file as `READONLY_MONGODB_URI`.
3. Keep `MONGODB_URI` pointed at a local database (or unset) and restart the API server.

The Orders page reads from the read-only connection and disables order mutations when it is active. Do not use the production write-enabled URI for `READONLY_MONGODB_URI` or commit `.env`.
