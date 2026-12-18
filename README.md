# PC Simulator App Template

https://jim-g.com/docs/pc-simulator/custom-apps


Make your own app for Jim G PC Simulator. Start the resource and the app shows up in the PC's App Store. No PC config to touch.

```
my_pc_app/
  fxmanifest.lua
  config.lua       name, icon, price, window size
  server.lua       optional server code
  html/
    app.js         your app
    app.css        its styles
    icon.svg       its picture
```

## Getting started

1. Copy this folder and rename it (any name works)
2. Change `id` and `name` in `config.lua`
3. Build your app in `html/app.js`
4. Add `ensure my_pc_app` to your `server.cfg`

The console prints `app added` when the PC picks it up. Restart your resource after a change, then sit back down at the PC.

The line that hooks it into the PC is in `fxmanifest.lua`:

```lua
pc_simulator_app 'config.lua'
```

## config.lua

| Setting | |
|---|---|
| `id` | Unique. Small letters, numbers and `_` |
| `name`, `desc`, `author` | Shown on the desktop and in the store |
| `icon`, `color` | Letter or emoji and colour, used when there is no picture |
| `pic` | Picture in `html/`. Or one per OS: `{ facade = 'a.png', fruit = 'b.png', penguix = 'c.png' }` |
| `window` | `{ w = 36, h = 24 }` in rem. Add `minW` / `minH` for the smallest size |
| `price` | 0 = free |
| `os` | `'all'` or `{ 'facade', 'fruit', 'penguix' }` |
| `category` | Store group |
| `ramMb`, `minRamGb` | RAM it uses, and the least RAM a PC needs to open it |
| `sizeGb` | Space it takes on the drive |
| `dataMb` | Internet it uses per hour while open. It stops when the player's data runs out. 0 = works offline |
| `preinstalled` | OSes that come with it, e.g. `{ 'fruit' }` |
| `arcadium` | `true` = a game sold in Arcadium |
| `modes` | Arcadium only: `{ 'single' }`, `{ 'online' }` or both |
| `path` | Folder with app.js. Default `html` |

## app.js

```js
PC.registerApp({
  mount(ctx) {
    ctx.body.innerHTML = "<h2>Hello</h2>";
  },
});
```

`mount` runs each time the app window opens. Draw into `ctx.body`.

| ctx | |
|---|---|
| `ctx.body` | Your window |
| `ctx.view` | `true` for people watching the screen. They can't click, so skip clicks and server calls |
| `ctx.server(action, data)` | Calls `pcAction` in your server.lua. Returns a Promise |
| `ctx.settings.get(key, default)` / `set(key, value)` | Small values saved on the PC's drive. Start keys with your id |
| `ctx.fs.list()` / `read(name)` / `write(name, text)` | Text files on the drive. They show in the Files app |
| `ctx.ui.alert(title, text)` / `confirm` / `prompt` | Dialogs in the style of the OS |
| `ctx.notify(title, text)` | A pop up note |
| `ctx.setTitle(text)` / `ctx.close()` | Window title / close it |
| `ctx.onResize(fn)` | `fn(width, height)` when the window is resized |
| `ctx.sync()` | Tell people watching that something changed |

`mount` can return:

```js
return {
  destroy() {},        // window closed: clear timers
  getSync() {},        // small object for people watching
  applySync(data) {},  // runs on their screens with it
};
```

## server.lua

```lua
exports('pcAction', function(src, pcId, action, data)
    if action == 'hello' then
        return { ok = true, msg = 'Hi!' }
    end
end)
```

`src` is the player sitting at the PC. It only runs while they're at the PC and the app is installed. Check everything in `data` before you use it.

No server code? Delete `server.lua` and its line in `fxmanifest.lua`.

## Looks

Your app takes the OS colours and the player's theme on its own.

- Buttons and inputs: `pc-btn`, `pc-btn primary`, `pc-btn danger`, `pc-input`, `pc-card`, `pc-row`, `pc-muted`
- Colours: `var(--accent)`, `--bg`, `--panel`, `--text`, `--muted`, `--line`, `--ok`, `--warn`, `--danger`
- Use `rem` for sizes. Every monitor is a different size and the PC scales rem for you
- Give your CSS one unique class (like `.my-app`) so it never touches other apps

## Good to know

- Your id can't match a built-in app or another app
- Stop the resource and the app leaves the store. Players keep it installed and it comes back when you start it again
- Server owners can turn off outside apps, block one, or change its price in PC Simulator (`Config.AppStore.outside`)

## Licence

This template is MIT licensed (see `LICENSE`). Use it, change it, and share or sell the apps you make with it.

- PC Simulator is a paid resource. It isn't included here and isn't covered by this licence
- Your app needs PC Simulator on the server to run
- Please say your app is made for Jim G PC Simulator (`jim_g_pc_and_crypto`) so people know what it needs
- Just don't make it look like an official Jim G app unless it is
