# Remote Audio

Consent-based remote audio capture and controller PWA. Built with Next.js, TypeScript and MediaRecorder. The capture phone requires an explicit microphone permission and displays recording status. Blackout is a visual dimming overlay only; it does not bypass browser or operating-system privacy indicators or guarantee background recording.

## Architecture
- Next.js frontend on Vercel.
- Separate persistent WebSocket signaling service (Render/Railway or equivalent).
- `NEXT_PUBLIC_SIGNALING_URL` points to the WSS endpoint.
- Recording storage is local-only in the initial prototype; remote upload, retention TTL and deletion require a secure storage backend.

## Run
`npm install && npm run dev`

## Build
`npm run build`

## Privacy
Only record with the knowledge and consent of everyone involved. Browser and OS microphone indicators remain enabled. Mobile browsers may suspend capture when backgrounded or locked.