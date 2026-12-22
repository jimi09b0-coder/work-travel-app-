# WorkWay Smart — Python 3 / Pydroid 3 local run

This optional local bridge lets you preview the current WorkWay Smart files in Pydroid 3 and confirms that the browser can reach the Python 3 process.

## Start on Android

1. Open the WorkWay Smart repository folder in Pydroid 3.
2. Stop an older `python -m http.server 8080` process first if it is still running.
3. Run:

   ```bash
   python py3_server.py
   ```

4. Open `http://127.0.0.1:8080/` in the browser on the same device.
5. The navigation area should show **Python 3 connected**. You can also open `http://127.0.0.1:8080/api/health` to check the bridge response.

## What this connection does

- Serves the current app files through Python 3.
- Exposes a small `GET /api/health` endpoint for connection status.
- Uses loopback (`127.0.0.1`) by default, so the development server is not exposed to the local network.
- Requires no pip packages and does not expose Supabase or OpenAI secrets.

## Important deployment note

Pydroid 3 is a local development/preview runtime. It is not a production server for the public Vercel or GitHub Pages app. The hosted app continues to use its configured Supabase and Edge Function services; the Python 3 indicator appears only when the page is opened from localhost.
