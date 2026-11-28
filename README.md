# Remote Audio

Consent-based remote audio capture and controller PWA. Next.js frontend with MediaRecorder, explicit microphone permission, visible recording state and visual blackout mode. The blackout overlay does not bypass OS privacy indicators and does not guarantee background recording.

## Deployment
Frontend: Vercel. Signaling: separate persistent WebSocket host. Set `NEXT_PUBLIC_SIGNALING_URL` to the WSS endpoint. The prototype stores recordings locally in browser memory; remote transfer, authentication, TTL storage and deletion are not yet enabled.

## Run
`npm install && npm run dev` / `npm run build`.

Only record with the knowledge and consent of everyone involved.