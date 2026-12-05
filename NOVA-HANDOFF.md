# NOVA • My Life M.A.P. — Live Project Handoff

> Operational continuity document. This repository may be public. **Do not put private travel dates, lodging, addresses, personal contacts, health, financial information, credentials, or family logistics here.**
>
> Last reviewed: 2026-11-13. Read the latest commit history and actual files before assuming this document is current.

## Primary mission
Build **My Life • My Mission • My M.A.P.** as a living vision board that evolves as life happens, not as a backlog for later.

## Default interpretation
Within the NOVA • My Life project, “my website,” “my life,” and “my maps” ordinarily refer to this M.A.P. project unless a different website is explicitly named. CC'S Technical Services is a distinct business site.

## Canonical systems
- Website and public M.A.P. data: this GitHub repository, default branch.
- M.A.P. life entries: `assets/map/data/entries.js` (verify live schema before edits).
- Private context and operating preferences: ChatGPT Project files and user-authorized connected systems; **not this public repository**.
- Calendar: authorized calendar source for scheduling; do not infer a calendar event was created from a chat message.

## Operating loop — execute in the same turn
1. Understand what changed and whether the user intends an update or is just exploring.
2. Read current repository files and any relevant authorized source. Check for duplicates and newer changes.
3. Separate public story from private logistics; seek confirmation before publishing sensitive material.
4. For authorized, non-sensitive changes, update the canonical file or site immediately. Preserve schema and existing entries.
5. Verify commit SHA, changed paths and resulting data. Distinguish committed from deployed/live.
6. Update this handoff when project state materially changes; keep it short and factual.
7. Report what was done, what was not done, and the next action. Never claim a background sync or automatic trigger that isn't configured.

## Social reconciliation — November 13, 2026
- 97 master entries; retained all 96 and added the verified November 11 veteran-owned Facebook post.
- Reviewed 113 analytics rows: 22 business Facebook, 2 Instagram feed, 9 Reels, 79 TikTok, 1 legacy YouTube. Previously published Instagram planner story remains included.
- Saved 5 available source previews as local WebP assets. Most returned thumbnail URLs were expired/blocked or returned invalid image bytes. These are previews, not full videos or complete photo carousels.
- Shared galleries now offer click-to-load original Facebook, Instagram, TikTok and YouTube posts, with permanent source links for sign-in/embedding restrictions. No third-party player is loaded until requested. Profile links are not treated as videos.
- Preserve the intro, map/pins and five newest-first cards. Grouped source posts stay in one moment carousel. Personal and business Facebook are distinguished in the directory.
- Coverage: `docs/social-coverage-2026-11-13.json`. Personal Facebook, X and newer Looking4Lift channel history remain unconnected; no full-archive claim.
- Prior Pages build completed, artifact upload failed after retries. Latest old run had startup_failure and could not be retried. Verify the new commit deployment separately.
- Local content/privacy/player tests: 6 pass. Full browser suite attempted but Chromium cannot create its singleton socket in this executor (Operation not permitted); use CI for full browser validation.

## Current state — November 11, 2026
- Baseline main `17500ec`: Looking4Lift flight journal and preserved branding files. Pages deployment run 43034705619 succeeded.
- Shared master now contains 96 entries: retained 94, added November 9 CC’s service post and November 11 published Looking4Lift Instagram story, with source URLs and media references.
- Launch entry distribution now records the already-live first YouTube Short instead of an empty publication record.
- Twelve main routes link to the shared profiles/project directory, CC’s and current Looking4Lift YouTube. Professional page identifies CC’s as primary business and Falcon Security as subcontract work.
- Looking4Lift links the current user-supplied Cloudbase Game Labs community invitation.
- Preserve cinematic intro → welcome → map/pins → five newest-first journey cards → expansion. November 7 newest-first fix supersedes earlier active-first wording.
- See `docs/social-coverage-2026-11-11.json` for exact coverage. Do not overwrite the November 7 historic source inventory.
- Existing CI failure: browser dependency installation could not resolve Ubuntu package mirrors; tests did not run. Workflow now uses the version-matched Playwright container with browsers/system dependencies preinstalled. New run still needs checking after publication.
- Local content/privacy tests passed (5). Local browser launch failed on restricted socket creation; this does not establish a site failure.
- Outstanding: actual Pops/Mexican Train photos, complete social/video archive, current YouTube upload access, personal Facebook/X, LinkedIn/Indeed profile access and preview, legacy robotics draft PR conflicts and printable CAD validation. No automatic cross-platform sync is running.
- Private job scope, supplier prices, calendar appointments, payment and family logistics belong in private project records.

## NOVA Forever Build — PC, workbench, agents, robot (2026-10-27)
- Vision: a persistent, model-agnostic NOVA companion, not a website-only project. Communication should capture events and, within approved rules, update My Life M.A.P. in near-real time.
- Home compute: existing PC (i7-10700K / RTX 3070) is the intended always-on initial host for a local NOVA runtime, agent coordinator, queues, logs, and authorized integrations. Hardware/software deployment is **planned, not yet verified or installed**.
- Workbench: build and test electronics, sensors, robotics, 3D-printed parts, firmware, and a universal NOVA Dock Interface. HOME is the first charging/service/data dock.
- Physical companion: small expressive independent robot with camera eyes, voice, mobility and arms; later boards interchangeable tracked, flying, or other carriers. Provisional companions BUDDY and PIP share the universe and docking standard.
- Architecture: user speech/text → authenticated capture → structured event → privacy classification and policy → authorized agent action → validation → versioned GitHub M.A.P. update → deployment check → user-visible confirmation. Private records remain outside the public repository.
- Local agent behavior: event-driven workers and optional scheduled checks, with explicit permissions, audit trail, deduplication, rollback and human approval for sensitive publication or consequential device actions. No claim of continuous ChatGPT awareness or always-on listening until the separate local runtime and consent-based input are configured.
- Priority next build: inventory the PC environment, choose local runtime and remote access strategy, create a private event store and publication rules, implement one end-to-end text-to-M.A.P. pipeline, then add voice, monitoring, workbench and robot control.


## GitHub-first delivery and PC handoff (2026-10-27)
- Default workflow: build and update project artifacts directly in GitHub through the available authorized connector during the conversation. GitHub is the canonical online delivery and version-history location for website, agent source code, setup guides, and robot/workbench project files.
- No need to wait for PC access to write code, documentation, configuration templates, or website changes. Commit and link completed work immediately when feasible.
- For anything requiring local execution (installing dependencies, flashing devices, configuring hardware, secrets, testing PC services), provide an actionable handoff: exact GitHub path/commit, commands or steps, expected result, and what the user needs to report back.
- Later local automation may pull from GitHub, run tests and deploy approved changes. That synchronization is a planned capability, **not currently verified as running**.
- GitHub being online does not itself run a persistent PC agent, grant machine access, or guarantee deployment. Never store passwords, API keys, private personal records or exact family travel plans in a public repo. Use a private repo or secret manager for sensitive operational material.
- Keep conversation-driven changes flowing: implement → commit → verify → notify user of only necessary local steps. Never claim unperformed actions.

## Update log
| Date | Change | Evidence | Open item |
|---|---|---|---|
| 2026-10-27 | Added two upcoming public-safe life entries | `0a6220f` | Reconcile counts; verify deployment |
| 2026-10-27 | Established GitHub-first delivery and explicit PC handoff | This file | Implement local sync when PC is ready |
| 2026-10-27 | Recorded always-on PC / agent / workbench / robot architecture | This file | Implement and test local runtime |
| 2026-10-27 | Established canonical handoff protocol | This file's creation commit | Keep current with future changes |

## December 5, 2026 · Returned travel becomes experience

Chris authorized public trip photos/video, hotel naming/linking and completed destination pins. Updated the existing Cancún and family Carnival Valor IDs to `done`; anniversary gratitude is also experienced. Archived the duplicate cruise-planning record while retaining its ID and link to the completed trip. Added `cancun-experienced-20261205` as a newly published recap linking the original trip, Family, Food & Travel, hotel and creator flow. Shared data feeds the homepage, category pages and Explore without separate copies.

Five supplied personal photos and one optimized pool video are in `assets/map/moments/cancun-2026/`. Unlocated pier photo and other clips were not assigned invented venues. Hotel identity/address checked against https://www.barcelo.com/en-us/occidental-costa-cancun/ ; approximate venue coordinates sourced from https://mapcarta.com/W503283670 (not exact GPS). Existing city pin retained. No kiteboarding completion or sponsorship claimed. No social account tags/posts sent; website hotel links and hashtags only.

Validation: six shared-content unit checks passed; evaluated the master plus supplement together and verified unique IDs, completion states and local media paths; `git diff --check` passed. Browser regression launch was blocked by the environment's missing Chromium binary; browser download returned HTTP 403. Browser suite must be verified by GitHub Actions after push.

## Social reconciliation and publishing direction — December 5, 2026
- Reviewed November 5–December 5: 3 CC’s Facebook rows, 5 Instagram feed rows, 10 personal TikToks; Reels and legacy YouTube returned zero. Also read all 7 NOVA TikTok Studio posts and recent public personal Facebook posts. Full personal Facebook history stopped behind sign-in; X failed to load. Current Looking4Lift YouTube was subsequently inspected: two visible Shorts, both now linked to their existing entries. Discord remains unaudited.
- Master now has 112 entries: preserved 102 and added 10; attached 26 new original-source links. Linked today’s published Cancún TikTok to its existing recap and recorded its publication URL; added Chris’s livestream and Kat’s attributed public recap to the trip. Four captionless TikToks are grouped without invented stories.
- Added CC’s referral gratitude, food-truck park concept, neutral internet troubleshooting note, personal social notes, Thanksgiving, gaming invitation, CC Boys, community glider run, and NOVA’s creative experiment. No private messages, payment details, personal contact numbers, or future itinerary were copied into the site.
- User’s publishing direction: conversation/media → canonical My Life record → brand-based platform versions. Begin with review and manual destination choices; enable automatic routing only for established approved routes with tested connections. Personal Facebook covers life; CC’s routes business work; Certified Monster X focuses on crypto/NFT/technology; Instagram focus and mixed TikTok routing need refinement; Looking4Lift covers flying/adventure.
- Composer /manage/ already provides platform checkboxes, export and native phone sharing. It does not directly publish. Never mark native sharing as confirmed publication. Owner-only publishing requires authenticated ownership, secure server-side platform authorization, destination-specific previews, deduplication and confirmed remote post IDs/statuses. Hiding buttons is not access control.
- Audit: docs/social-coverage-2026-12-05.json. No recurring sync configured or social posts newly sent in this pass.
