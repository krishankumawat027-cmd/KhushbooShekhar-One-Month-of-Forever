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

The Pre-Wedding Film and Varmala Moments sections use YouTube embed URLs configured in `src/config/media.ts`. The original MP4 files remain in `public/videos/` and are stored in Git LFS.

The production build verifies that every local MP4 in `public/videos/` is a real file and fails with an LFS-specific message if a pointer was checked out instead.

The wedding highlights section has no video in this repository yet. Add the real MP4 under `public/videos/wedding/` and list its public URL in `src/config/media.ts` before it can play.
