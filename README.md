# Home Assistant theme

A custom theme for our Home Assistant. Theme files live in `themes/`.

## How changes go live

1. A change arrives as a pull request.
2. Review it and merge it into `main`.
3. Copy the files in `themes/` into the `themes` folder inside Home Assistant's configuration folder.
4. Run the `frontend.reload_themes` action in Home Assistant.

Merging on GitHub does not change Home Assistant by itself. Steps 3 and 4 do.

## One-time setup

Add this to `configuration.yaml`. If there is already a `frontend:` section, add only the `themes:` line to it.

```yaml
frontend:
  themes: !include_dir_merge_named themes
```

Check the configuration, then restart Home Assistant.

Each person chooses the theme in their own user profile, so adding it here does not change anyone else's view.

## Keep out of this repo

Passwords, tokens, `secrets.yaml` and the rest of the Home Assistant configuration.
