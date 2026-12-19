# Home Assistant theme

A custom theme for our Home Assistant.

- `themes/` holds the theme: its colors, corners, sizes and font names.
- `www/teal/` holds the Geist and Geist Mono fonts, the Lucide icons, and `teal.js`, the small script that loads them.

## How changes go live

1. A change arrives as a pull request.
2. Review it and merge it into `main`.
3. Copy the files in `themes/` into the `themes` folder inside Home Assistant's configuration folder.
4. If anything in `www/teal/` changed, copy that folder to `www/teal` inside the configuration folder too.
5. Run the `frontend.reload_themes` action in Home Assistant.

Merging on GitHub does not change Home Assistant by itself. Steps 3 to 5 do.

## One-time setup

Copy `themes/` and `www/teal/` into Home Assistant's configuration folder, as in steps 3 and 4 above.

Then add this to `configuration.yaml`. If there is already a `frontend:` section, add only the lines it is missing.

```yaml
frontend:
  themes: !include_dir_merge_named themes
  extra_module_url:
    - /local/teal/teal.js?v=1
```

When `teal.js` changes, raise the number after `?v=` and restart, so browsers load the new copy.

Check the configuration, then restart Home Assistant.

Each person chooses the theme in their own user profile, so adding it here does not change anyone else's view.

## Icons

Anywhere Home Assistant asks for an icon, type `lucide:` and the icon's name, such as `lucide:house`. The names are listed at https://lucide.dev/icons.

Icons built into Home Assistant's own buttons and menus stay as they are.

## Fonts and icons included

- Geist and Geist Mono 1.10.0, SIL Open Font License (`www/teal/fonts/LICENSE.txt`)
- Lucide 1.94.0, ISC License (`www/teal/icons/LICENSE.txt`)

Files in `www` can be opened by anyone who knows their address, without signing in, so only put freely licensed files there.

## Keep out of this repo

Passwords, tokens, `secrets.yaml` and the rest of the Home Assistant configuration.
