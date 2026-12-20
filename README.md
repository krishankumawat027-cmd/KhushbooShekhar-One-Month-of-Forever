# KhushbooShekhar-One-Month-of-Forever

A cinematic wedding anniversary website celebrating Khushboo and Shekhar.

## Development

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Run the production build and tests:

```sh
npm run build
npm test
```

## Video deployment

The pre-wedding and varmala MP4s are stored in Git LFS. For Vercel Git deployments, enable Git LFS in the project's **Settings → Git**, then redeploy so Vercel fetches the actual video files instead of their small Git pointers.

The wedding highlights section has no video in this repository yet. Add the real MP4 under `public/videos/wedding/` and list its public URL in `src/config/media.ts` before it can play.
