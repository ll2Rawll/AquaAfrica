# AquaAfrica

[AquaAfrica on GitHub Pages](https://ll2rawll.github.io/AquaAfrica/) helps supporters discover water programs and give directly to Water For People. AquaAfrica is an independent directory. Program operators manage water delivery, maintenance, gift allocation and receipts.

## Visitor journey

1. Explore three country programs and filter by country.
2. Open a summary and follow the country report for the implementing organization's account of its work.
3. Bookmark relevant programs on the device, or continue to the organization’s official donation page. Its general giving form accepts unrestricted support. Country selection is for discovery.
4. Revisit saved programs and consult the original source for progress.

## Implementation and deployment

The complete static app lives in `docs/`. Serve it locally with `python3 -m http.server 8000 --directory docs`. GitHub Pages serves the root of the `gh-pages` branch. After editing `docs/` on `main`, copy its contents (including `.nojekyll`) to the root of `gh-pages` and push the release. Changes to the publishing branch deploy automatically. Relative links support the repository subpath.

`index.html` contains navigation, directory and approach sections. `app.js` holds program summaries, filters, direct giving links and device-local bookmarks. `style.css` controls the responsive layout. Self-hosted images, font and photo credits travel with the site. The app has no account, analytics or payment backend.

## Program sources

- [Uganda](https://www.waterforpeople.org/uganda/) — water services in Kamwenge and Luuka, and operator training.
- [Rwanda](https://www.waterforpeople.org/rwanda/) — district piped networks and maintenance capacity.
- [Malawi](https://www.waterforpeople.org/malawi/) — solar-powered supply in Neno.
- [Official giving form](https://give.waterforpeople.org/page/50578/donate/1).
- [Photo credits](docs/credits.html). The documentary photos illustrate the countries and water access. DM Sans is distributed under the license in `docs/assets/OFL.txt`.

## Operating plan

| Stage | Owner | Work and completion criterion |
| --- | --- | --- |
| Launch | Maintainer | Publish the directory. Verify the public URL, images, country filters, saved list and outbound links on desktop and mobile. |
| Review quarterly | Editor | Compare every summary with the linked country page. Check the donation destination and its gift restrictions. Update or remove stale entries. |
| Expand the directory | Editor | Select programs with an official operator, country report and public giving route. Verify each claim and photo license before adding the record and country option. |
| Evaluate | Maintainer | Track directory coverage and broken links. Attribute donations or water-delivery outcomes only when an operator provides documented reporting. |
