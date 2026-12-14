# Wakebound

[Download for Mac](https://github.com/Sectonic/wakebound/releases/latest/download/Wakebound.dmg)

[Trailer, screenshots and controls](https://sectonic.github.io/wakebound/)

[Play on itch.io](https://sectonic.itch.io/wakebound)

A first-person space survival game. Rescue the crew and find your way home, solo or with a friend on the same local network.

The game is free for macOS 13.3 or newer with Metal graphics. ChatGPT sign-in is required. Plan use is optional. The locally signed installer has not been notarized by Apple. See [installation details](https://sectonic.github.io/wakebound/#install).

## Publishing an update

1. Create a draft GitHub release with a version tag. Upload the tested installer as `Wakebound.dmg` and the corresponding `SHA256SUMS.txt`.
2. Verify the installer digest, then publish as the latest release. The page, README and itch.io use the stable latest download URL.
3. Add the release summary at the top of the Updates section in `index.html`. Check file size and requirements. Push to main to update GitHub Pages.
4. Test the public link and post any additional news on the existing itch.io project.

The repository contains the public site and promotional media. Game downloads are under Releases.
