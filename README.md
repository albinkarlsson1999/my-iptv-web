# my-iptv-web

Pick IPTV channels from [iptv-org](https://github.com/iptv-org/iptv) in your browser and save them to your own [my-iptv](https://github.com/albinkarlsson1999/my-iptv) playlist.

**[Open the app](https://albinkarlsson1999.github.io/my-iptv-web/)**

You can also install the app on your phone from your browser's menu (for example "Add to Home Screen").

![Screenshot of the channel list](screenshot.png)

## Setup

1. Create your own playlist repo from the [my-iptv](https://github.com/albinkarlsson1999/my-iptv) template. It can be private.
2. Create a [fine-grained token](https://github.com/settings/personal-access-tokens/new) with:
   - **Repository access:** only your playlist repo
   - **Permissions:** Contents, read and write
3. Open the app, expand **Settings** and enter your repo (`username/repo`) and token.
4. Reload the page, pick your channels and press **Save**.

## How it works

The app commits your selection to `channels.txt` through the GitHub API. That starts a GitHub Action in your repo, which builds the new playlist. There is no backend.

Your token is stored in your browser and is only sent to GitHub. Don't use the app on a shared computer.

## Run locally

```bash
npm install
npm run dev
```

Built with React and Vite.
