# Wallet Guide V2

An independent, English-language support project by slyouedket. The nine guides are adapted from the original Wallet Guide. Check product behaviour against [TensorPass Help](https://tensorpass.app/help) and the [wallet protocol](https://tensorpass.app/docs/protocol/wallet-provider) before publishing.

## Run locally on Windows

1. Stop the earlier server with Ctrl+C. Extract the archive.
2. In the folder containing server.mjs type cmd in File Explorer's address bar and press Enter.
3. Run `node server.mjs` and keep that window open. No npm install is needed.
4. Open http://127.0.0.1:4173/ in Chrome. Use Ctrl+Shift+R to refresh. Restart the server after editing index.html.

## Try a support case

- Search 403. Five possible symptoms appear. Searching wallet_window_closed should narrow this to one guide. Search 429 to compare two allowance issues.
- Open I closed the prompt. Rate the guide and select Prepare a report. Verify the suggested code against the actual error. Describe the environment, exact actions and result. Leave unknown details blank.
- Select Review report, edit the text and download it before refreshing. Changing the form regenerates the preview on the next review. No ticket is submitted.
- For an optional AI review, use fictional data and select Copy prompt for AI review. Open Ask AI, enter your public tpk_ key from https://plan.tensorpass.app/sites and load chat. Check the origin of any wallet prompt. Paste the text, review it and send it yourself. Check whether the reply flags missing evidence.
- Open Activity to check counts. These are guide opens on this browser, including repeat visits. They cannot measure user-wide demand or resolution rates.

## How it works

The Node server serves only the homepage on loopback. The HTML contains the English guides, styles and browser logic. Local storage holds the theme, up to 500 guide visits with ratings, and the public site key after the chat component loads. Clear activity and Forget key are separate controls. The app does not save report drafts to local storage. Downloads and copied text can persist outside the app.

Ask AI loads the AI Connect web component from jsDelivr. Loading the component does not confirm account access. Test a live question separately. The app does not read wallet logs, inspect account balances or fetch live incidents. Never include secrets or personal information. The chat provider may retain messages.

For a static deployment, place index.html at the site root and optionally set publicSiteKey in that file to the public site key for your registered domain. Anyone can inspect that value. Keep private credentials out of the source.
