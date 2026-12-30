# Lumen sample: how to run it

## First time only
1. Install **Node.js (LTS)** from https://nodejs.org. Keep the default options.
2. Install **VS Code** from https://code.visualstudio.com.
3. Unzip `lumen-sample.zip`. On Windows use right-click, **Extract All** (don't run it from inside the zip).
4. In VS Code: **File > Open Folder** and pick the `lumen` folder, the one that contains `package.json`.
5. Open **Terminal > New Terminal** and run:
   ```
   npm install
   ```
   You need internet, and it can take a few minutes.

## Every time you want to run it
```
npm run dev
```
Open http://localhost:3000 in your browser. Keep the terminal open. Press **Ctrl + C** to stop.

Saved changes appear in the browser automatically.

## See it on your phone
Connect the phone and computer to the same Wi-Fi. Run `npm run dev`, and on the phone open the **Network** address shown in the terminal. School Wi-Fi or a firewall may block this.

## Where things are
| File | What it controls |
|---|---|
| `app/page.js` | Screens, tabs, posts, intro, sample data |
| `app/Candle.js` | Candle animation |
| `app/Groups.js` | Group chat |
| `app/Icon.js` | Icon buttons and hover labels |
| `app/globals.css` | Colors and styles |
| `app/layout.js` | Page title |
| `package.json` | Libraries and commands |

## Common changes
- **Colors:** edit `--color-night` and `--color-flame` in `globals.css`.
- **Intro text:** edit `INTRO` in `page.js`.
- **Sample posts:** edit `SEED` in `page.js`, then press "Reset sample data" in Profile.

## Problems and fixes
| What you see | What to do |
|---|---|
| `npm` or `node` is not recognized | Install Node.js, then close and reopen VS Code. Check with `node -v` (use version 20 or newer). |
| PowerShell says running scripts is disabled | In the terminal's dropdown choose **Command Prompt**, then run the command again. |
| `Could not read package.json` | You are in the wrong folder. Run `cd lumen`, or reopen the correct folder. |
| `next` is not recognized | Run `npm install` first. |
| `npm install` fails | Check your internet, delete the `node_modules` folder and `package-lock.json`, then try again. |
| Port 3000 is in use | Use the other address the terminal shows, or close the other terminal. |
| Blank or odd screen | Hard refresh with Ctrl + Shift + R. If needed, stop, delete the `.next` folder, and run `npm run dev`. |
| Old data or intro won't come back | Profile, then "Reset sample data". |
| Anything else | Copy the whole red error message and send it to the AI or developer helping you. |

On a Mac, use Cmd in place of Ctrl for refreshing. Ctrl + C still stops the server.

## Updating to a new version
Back up your `lumen` folder first. A new zip **replaces your edits** if you copy it over them. Then run `npm install` and `npm run dev`.

## What doesn't work yet
There are no real accounts or shared data. Everything is saved only in your browser, and clearing browser data erases it. Companions are sample names, Bible text isn't imported, and there is no moderation. Don't invite real users yet.

## Later: Supabase and going online
1. Supabase has to be added to the code first. Then your project URL and public key go in a file named `.env.local`.
2. Never share or upload the **service role (secret) key**.
3. To publish: put the code on GitHub, import it at https://vercel.com, and add the same environment variables there.
4. Don't upload `.env.local`, `node_modules` or `.next` to GitHub.
