# Kepler site against SpaceX, Anduril, Figure, Codex and Cursor

8 December 2026. Each site opened at 1440×900 in a browser; page height and headings measured with JavaScript.

## The numbers

| Site | Home page height | Sections | Display font | What fills the screen |
|---|---|---|---|---|
| Figure | 4,417 px | 6 | PP Neue Machina (licensed) | Their own filmed robot, full bleed, every section |
| Anduril | 5,258 px | ~7 | Helvetica Now Display (licensed) | Hero video, then a bento grid of product photos with only the product name |
| SpaceX | 5,718 px | 6 | D-DIN Bold (free, OFL) | One full-bleed photo or video per section; headline, one sentence, one "Explore" button |
| Codex | 8,375 px | ~12 | OpenAI Sans (licensed) | Gradient hero, customer logos, the real app in a large frame |
| Cursor | 9,047 px | ~14 | CursorGothic (licensed) | The real app in a frame over painted landscape artwork |
| **Kepler home** | **8,281 px** | **8** | Montserrat (free) | MuJoCo reel, real app captures, UI cards |
| **Kepler product** | — | **8** | Montserrat | Then-vs-now film, real captures, live PushT replay |

## Where Kepler is behind

1. **Footage of a real robot.** Figure and SpaceX film their own hardware. Kepler has no robot to film, so its hero is a simulation. The archive and NASA footage helps on /product, but the home reel is still renders. Filming any real arm running a Kepler-tested policy is the biggest single upgrade.
2. **Too long for what it says.** Figure tells its whole story in 6 screens. Kepler's home is about twice as tall, with 8 sections and about 2,150 characters of body text. Candidates to cut or merge: Models and Lanes (one "Agents" section), Integrations (the logo strip already covers it), Limits (move to /product or /docs).
3. **Sections end in dead ends.** Every SpaceX, Figure and Anduril section ends with one small action ("Explore", "Learn more"). Most Kepler sections have none. Each should link to its /product anchor.
4. **Cards instead of pictures on home.** The Models, Lanes and Verdict sections are hand-built UI cards. Codex and Cursor show UI too, but always as the real app in a big frame (Cursor's sits on artwork). The home page would read stronger with one large real screen per section and the cards moved to /product.
5. **No proof from other people.** Codex and Cursor have customer logos and quotes; Figure shows its team. Kepler has none, and must not fake any. What it can show honestly is the signed PushT result and the research posts.
6. **Licensed type.** Four of the five use a bespoke or licensed face. Montserrat is good but common. D-DIN (SpaceX's face) is free under the OFL if a more technical feel is wanted.

## Where Kepler is level or ahead

- **Real product UI.** The demo and /product now show the real app at HEAD and a replay drawn from a real model test's log, which none of the hardware sites can do.
- **Honesty.** Compare pages quote vendor docs with dates; limits are stated on the home page. No reference site does this.
- **Machine readability.** llms.txt, JSON-LD on home and compare pages, keywords. Only Codex comes close.
- **Nav.** Transparent, hides on scroll, Company dropdown: matches Figure and SpaceX.

## Fixed in this pass

- Headings no longer end in a period (none of the reference sites use one).
- /product hero: then-vs-now film instead of a still photo.
- "The second it goes wrong": a live replay of a real model test instead of a low-resolution capture.
