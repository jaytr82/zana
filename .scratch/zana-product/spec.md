Status: ready-for-agent

# ZANA Product Specification

## Problem Statement

Zimbabwean artists and listeners lack a trusted, locally focused place to discover Zimbabwean music and see which songs are gaining popularity. Artists have limited ways to submit music, establish an official profile, and gain visibility. Listeners have no single chart that explains how a song earned its position. The wider music industry also lacks a shared digital platform that can connect artists, labels, fans, and audiences in the diaspora.

ZANA will establish a credible Zimbabwean music chart and discovery product first, then grow into a broader music-industry ecosystem. The official chart must be based on verified activity, explain its published results, and remain protected from paid placement or manipulated engagement.

## Solution

Build ZANA as a Zimbabwe-first music chart and discovery service, accessible on the web, Android, and iOS from the first release. Its central product is the ZANA Top 100: an automated weekly national chart supported by daily activity, artist and label submissions, verified listening and free voting, editorially curated discovery, and administrator investigation and correction tools.

The platform welcomes listeners in Zimbabwe and internationally. Music eligibility is based on Zimbabwean artists, Zimbabwean-produced music, and qualifying collaborations involving Zimbabwean artists. Artists retain ownership of their music. ZANA receives only the permissions necessary for the specific uses an artist or rights holder authorizes.

The first release establishes the chart, artist profiles and verification, music discovery and submissions, verified listening and voting, chart administration, and anti-manipulation controls. ZANA Music Awards, ZANA Radio, the Music Directory, and broader artist services are later parts of the ecosystem, not first-release deliverables.

### First-release requirements and acceptance criteria

- A visitor can discover the official ZANA Top 100 and open song and artist details on the website, Android app, and iOS app.
- The product can show daily activity while publishing one official weekly chart every Friday. The collection period closes before publication; its exact boundaries and Friday publication time are configurable product decisions to finalize before implementation. Times are interpreted in Zimbabwe local time.
- Each published chart is calculated from eligible, verified signals using a versioned, administrator-configurable weighting configuration. No percentage weights are prescribed by this spec. Weight values must be researched against available data sources, data quality, and fraud risks before production use.
- Chart calculation is automated. Authorized administrators can investigate irregularities and make justified corrections. The system records the actor, action, reason, relevant chart period, and before-and-after values for scoring configuration changes and chart corrections.
- Public chart entries expose the current position, previous position, highest position achieved, number of weeks on the chart, new-entry status, and biggest-climber and biggest-faller indicators. These indicators must be calculated from published chart history, not editorially assigned.
- The catalog supports administrator-managed entries and submissions by artists and record labels. A submission captures song title, primary artist and collaborators, genre, release date, cover artwork, an audio file or external listening link, producer and label where applicable, and a rights/permission confirmation.
- Artists can register before verification. They can claim an existing ZANA-created profile by submitting verification evidence. An administrator reviews the claim; only approved artists receive the verified badge and access to features designated as verification-gated.
- Listeners can create accounts, listen to authorized in-app audio or follow external links, and cast free votes. Voting and listening activity can be used only after passing the applicable account, eligibility, rate-limit, verification, and fraud checks.
- The system accepts internal listening events and verified external platform data only where a legitimate integration and reliable source are available. ZANA never represents inaccessible or unverified external stream counts as known facts.
- Suspicious listening, automated voting, duplicate accounts, and coordinated manipulation can be detected and queued for administrator investigation. The exact detection thresholds and vote limits are not fixed by discovery and must be set through research and policy configuration.
- A paid promotion, sponsorship, subscription, or advertising payment cannot purchase or secretly alter an official chart position. Sponsored content and paid placements are clearly labelled and visually distinguishable from earned chart positions.
- Product interface text supports English, Shona, and Ndebele at launch, with an architecture that can support additional languages later.
- The first release supports email/password authentication through Supabase. Phone one-time codes and Google/Apple sign-in are deferred to a later release.
- Full playback is available only for music ZANA is authorized to host or play. Other entries can link to authorized external services. Uploaded audio and artwork are stored only for permitted uses.
- The first release works for the Zimbabwe launch market and remains accessible to international listeners, who may listen, follow artists, vote, view rankings, and share music.

### User Stories

1. As a listener in Zimbabwe, I want to see the official ZANA Top 100, so that I can find the country's current chart leaders.
2. As an international listener, I want to browse ZANA without a Zimbabwe-only account restriction, so that I can discover Zimbabwean music from abroad.
3. As a listener, I want to see daily activity as well as the official weekly chart, so that I can follow momentum between Friday chart releases.
4. As a listener, I want to see a song's current and previous position, so that I can understand whether it moved up or down.
5. As a listener, I want to see the highest position and number of weeks on chart, so that I can understand a song's longer-term performance.
6. As a listener, I want new entries, biggest climbers, and biggest fallers to be identified, so that weekly changes are easy to scan.
7. As a listener, I want chart positions to be based on verified activity and published rules, so that I can trust the result.
8. As a listener, I want to hear full tracks when ZANA has permission and otherwise follow an external listening link, so that I can access music without ZANA exceeding its rights.
9. As a listener, I want to vote for songs for free, so that I can support music without pay-to-win ranking.
10. As a listener, I want my account and activity to be protected from duplicate or automated voting, so that my participation contributes to a credible chart.
11. As a listener, I want to discover artists and songs through curated features as well as chart rankings, so that ZANA can surface music beyond the current top positions.
12. As a listener, I want to use ZANA in English, Shona, or Ndebele, so that I can use the service in a preferred launch language.
13. As a listener, I want the same core chart and discovery experience on web, Android, and iOS, so that I can use ZANA on my preferred device.
14. As a listener, I want to create an account and sign in with email and password, so that I can use ZANA with the basic Supabase authentication flow. (Phone OTP and Google/Apple sign-in are later release options.)
15. As a listener, I want to follow artists, save songs, create playlists, and share music, so that I can keep and circulate music I enjoy. (Later release; may be phased.)
16. As a listener, I want to follow other listeners and comment on songs or artist updates with moderation and privacy controls, so that I can participate in a safe music community. (Later release; may be phased.)
17. As an artist, I want to register and create a basic profile before verification, so that joining ZANA does not depend on prior approval.
18. As an artist, I want to claim a profile that ZANA has already created for me, so that I can manage my official artist presence.
19. As an artist, I want to submit verification evidence for an account or profile claim, so that ZANA can distinguish verified artists from unverified profiles.
20. As an artist, I want to know whether my verification request is pending, approved, or declined, so that I understand the status of my claim.
21. As an artist, I want to submit a song with its title, artist credits, collaborators, genre, release date, artwork, listening source, producer and label details where applicable, and rights confirmation, so that the catalog entry is complete.
22. As an artist, I want to submit an authorized audio file or external listening link, so that my music can be discovered in a form ZANA is permitted to use.
23. As an artist, I want to retain ownership of my music while granting only the permissions I choose, so that submitting a song does not transfer my copyright.
24. As an artist, I want to see my profile and submitted music represented accurately, so that listeners can find the right artist and work.
25. As an artist, I want to track chart positions and song performance through artist services, so that I can understand my reach. (Broader artist services are later release.)
26. As an artist, I want to use promotional services without buying an official chart position, so that promotion does not undermine chart credibility. (Later release.)
27. As a record-label representative, I want to submit music on behalf of artists with the required credits and permissions, so that label catalogs can be represented.
28. As a rights holder, I want ZANA to record which playback and promotional permissions apply to a submitted work, so that each use stays within its authorization.
29. As a catalog administrator, I want to create and curate initial song and artist entries, so that ZANA can launch with useful Zimbabwean music coverage.
30. As a catalog administrator, I want to review artist and label submissions, so that incomplete, ineligible, or unauthorized entries do not enter the catalog.
31. As a verification administrator, I want to review evidence for artist registration and profile claims, so that verified badges and gated capabilities are granted to the proper person.
32. As a chart administrator, I want the chart to calculate rankings automatically from eligible signals, so that official positions follow consistent rules rather than personal selection.
33. As a chart administrator, I want to configure and version scoring weights after data-source research, so that the chart can adapt to reliable evidence without hardcoded assumptions.
34. As a chart administrator, I want every scoring configuration change to retain an actor, reason, timestamp, and version, so that the effect of a change can be reviewed.
35. As a chart administrator, I want suspicious activity to be flagged for investigation, so that fraud controls can combine automated detection with human review.
36. As a chart administrator, I want to correct a proven data or integrity issue with a recorded reason, so that the published chart can be repaired transparently.
37. As a chart administrator, I want the system to retain the inputs and configuration behind each chart period, so that a result can be explained or recalculated after a legitimate correction.
38. As a chart administrator, I want to distinguish calculated positions from sponsored placements, so that commercial activity cannot be mistaken for chart performance.
39. As a chart administrator, I want the weekly chart to publish on Friday after its measurement period has closed, so that listeners receive a predictable official result.
40. As an editor, I want to curate music discovery, interviews, features, and emerging-artist coverage, so that ZANA can introduce listeners to music outside the chart. (Editorial operations may be phased after the core release.)
41. As an editor, I want editorial features to be visibly separate from chart rankings, so that coverage cannot be confused with earned positions.
42. As a business operator, I want to support advertising and sponsorship, premium subscriptions, artist promotion packages, sponsored placements, and branded campaigns, so that ZANA can develop multiple revenue streams.
43. As a sponsor, I want paid placements to be clearly labelled, so that audiences understand when content is commercial.
44. As a privacy-conscious listener, I want audience analytics and demographics to be used only where privacy permits, so that artist insights do not expose individuals.
45. As a future ZANA Radio listener, I want curated Zimbabwean music, emerging artists, genre-based stations, and presenters, so that I can discover music through radio programming. (Later release.)
46. As a future awards participant, I want ZANA Music Awards to recognize Zimbabwean artists and works, so that the ecosystem can celebrate the music industry. (Later release.)
47. As a future music professional, I want a Music Directory for artists, producers, labels, DJs, radio stations, promoters, event organizers, and venues, so that I can find industry contacts and services. (Later release.)

### Implementation Decisions

#### Product identity and audience

- Product name: ZANA, which the user defines as meaning one hundred (100).
- First-release product identity: ZANA Top 100, a Zimbabwean music chart and discovery service.
- Zimbabwe is the launch market. The service is internationally accessible from launch; listeners outside Zimbabwe may listen, follow, vote, view rankings, and share.
- Eligible music includes music by Zimbabwean artists, Zimbabwean-produced music, and qualifying collaborations involving Zimbabwean artists. Zimbabwean artists remain eligible regardless of residence, including the diaspora.
- All Zimbabwean genres and languages are eligible. English, Shona, and Ndebele are the initial interface languages; further languages may be added later.

#### Release boundaries

- First release: ZANA Top 100; artist profiles, open registration, profile claims and verification; discovery; initial administrator-built catalog; artist and label submissions; authorized playback or external links; verified listening and free voting; daily activity; weekly Friday chart publishing; chart transparency; administrator oversight; anti-manipulation controls; and web, Android, and iOS applications.
- The discovery explicitly approves additional genre charts and artist rankings. The first-release request prioritizes the national Top 100; the sequencing of genre-specific charts and artist rankings after the core chart is not specified. Do not silently make them a prerequisite for the first release.
- Long-term ecosystem, explicitly not first-release scope: ZANA Music Awards, ZANA Radio, ZANA Music Directory, expanded artist services and dashboards, and the broader industry-services platform.
- Additional community features (following listeners, playlists, saved favorites, and comments), full editorial operations, and artist promotional services are approved product directions but may be phased after the core release.

#### Catalog, profiles, and submissions

- A catalog entry can be created by ZANA administrators and submitted by an artist or record label. The initial catalog is built by administrators while registration and submissions are open.
- An artist may register before verification. Artist verification is required for a verified badge and for capabilities ZANA designates as verification-gated. The exact list of gated capabilities is a product-policy detail, not settled in discovery.
- An artist may claim a ZANA-created profile by providing evidence. An administrator approves or declines the claim. Verification evidence must not be exposed as public profile content.
- Song submissions capture title; primary artist and collaborators; genre; release date; cover artwork; uploaded audio or external link; producer and record label where applicable; and confirmation that the submitter has the rights or permission to submit.
- Submission permission is not a blanket grant of commercial, distribution, or playback rights. ZANA must obtain explicit permission for each use it makes, including display, preview, full playback, promotion, or distribution as applicable.
- Artists and rights holders retain ownership. ZANA stores uploaded audio only for authorized use. Where hosting or playback is not authorized, ZANA uses an external link where available.

#### Listening, voting, and source integrity

- Listening measurement combines eligible internal verified plays, verified external platform integrations where available, and other verified popularity signals. Signals without legitimate access or reliable verification must not be stated as known metrics.
- Voting is free. Votes contribute to chart performance but must not allow organized voting to dominate genuine listening popularity.
- Account verification, rate limits, and fraud detection protect voting and listening inputs. Discovery did not define a per-song voting cadence, numerical limits, or fraud thresholds; those values require evidence-based policy configuration.
- Anti-manipulation controls address fake streams, automated votes, duplicate accounts, and coordinated patterns. Automated detection supports administrator investigations; a flagged event is not automatically treated as proven misconduct unless policy establishes otherwise.
- Only eligible and verified activity can enter chart calculations. The system retains source and verification provenance sufficient to audit its use.

#### Chart calculation, governance, and transparency

- ZANA has one authoritative national Top 100. Genre charts and artist rankings are approved product directions, with sequencing beyond the first-release Top 100 left open.
- The service tracks daily activity and publishes an official weekly chart each Friday. Measurement closes before the Friday release; the precise window and publication time are to be configured, using Zimbabwe local time.
- Chart positions are generated by an automated weighted scoring engine using verified listening, votes, and other validated popularity signals. External data may contribute only when available through a legitimate and reliable integration.
- Do not invent or hardcode scoring percentages. Before production weights are selected, research the available sources, their reliability, coverage, fraud exposure, and appropriate normalization. Administrators can adjust approved weights, with changes versioned and audited.
- Administrators oversee calculations, investigate integrity concerns, and may correct irregularities. They do not manually choose positions as a substitute for the calculated chart. A correction must preserve its reason, actor, timestamp, affected period, and the relevant before-and-after result.
- A chart period must be reproducible from retained eligible inputs and the applicable scoring configuration, subject to legitimate data corrections and verified external-source availability.
- Public chart transparency includes current position, previous position, highest position, weeks on chart, new-entry status, biggest climber, and biggest faller. These values derive from chart history. ZANA must communicate the chart methodology accurately and must not fabricate unavailable metrics.
- Discovery does not require publication of exact numeric scoring weights or individual signal contributions. Do not claim those details as a settled requirement. Chart methodology and published movement information must still explain chart results in an understandable way.

#### Monetization and editorial integrity

- Approved revenue directions are advertising and sponsorships, premium subscriptions, artist promotional packages, sponsored chart placements, and branded music campaigns. The exact packaging, pricing, entitlements, and rollout order remain undecided.
- Payments, subscriptions, sponsorship, and promotional spend never secretly change an official chart score or position. Paid content and placements are clearly labelled and visually distinct from earned rankings.
- Editorial coverage may feature artists, releases, interviews, playlists, and emerging music. Editorial selection is separate from chart calculation and does not grant a chart position.
- A legitimate listen or vote generated by a promotion remains subject to the same verification, eligibility, and anti-manipulation rules as other activity; paying for placement is not itself chart activity.

#### Technology and application surfaces

- Mobile: React Native with Expo for Android and iOS.
- Web: Next.js.
- Backend: Supabase, including PostgreSQL, Supabase Auth, Supabase Storage for authorized assets, and Edge Functions for trusted business logic.
- First-release authentication method: Supabase email/password. Phone OTP and Google/Apple are deferred.
- Chart scoring, vote/listen acceptance, fraud-sensitive decisions, and administrative corrections must execute behind trusted server-side boundaries, not be trusted to a client application.
- Website, Android, and iOS clients use consistent product rules and support English, Shona, and Ndebele. Platform-specific UI behavior may differ while preserving the same permissions and chart results.

#### Future ecosystem

- ZANA Music Awards: future awards program recognizing Zimbabwean music and artists.
- ZANA Radio: future internet radio with curated Zimbabwean music, emerging artists, genre-based stations, and presenters. The founder's prior internet-radio experience informs this direction.
- ZANA Music Directory: future directory for artists, producers, record labels, DJs, radio stations, promoters, event organizers, and venues.
- Artist services: future expanded dashboards, performance analytics, profile and submission management, and promotional services. Any audience demographics are available only where privacy permits.
- These ecosystem services must preserve music ownership, chart independence, clear sponsorship labelling, and audience privacy.

### Testing Decisions

Tests verify observable behavior at the highest useful boundary and avoid assertions about internal implementation details. Shared business rules are tested once at backend/domain boundaries; web and mobile tests focus on their user-visible behavior rather than duplicating chart mathematics.

- **Chart engine boundary:** deterministic fixtures exercise verified inputs to published chart outputs, configured weight versions, period boundaries, and public movement statistics. Do not assert unapproved numeric weights. Test that a selected, approved configuration is applied consistently and recorded.
- **Activity trust boundary:** application/API contract tests submit valid and invalid listening and vote events and verify eligibility, source provenance, duplicate handling, rate limits, and suspicious-activity treatment. Exact thresholds remain configurable until researched.
- **Artist and rights boundary:** contract tests cover profile creation, profile claims, verification decisions, submission metadata, authorization, and permission-specific use of uploaded or linked music.
- **Administrator boundary:** test investigations, weight changes, chart corrections, audit records, and separation between calculated positions, editorial features, and sponsored placements through the application contract.
- **Platform boundary:** focused smoke tests exercise a representative discovery, listening, and voting journey on Next.js web and Expo Android/iOS, plus English, Shona, and Ndebele rendering. Keep canonical eligibility and scoring assertions in shared tests.
- **External-service boundary:** contract tests cover Supabase Auth, PostgreSQL row-level security, Storage, Edge Functions, and verified external listening-data adapters. Mock or sandbox external providers; do not rely on inaccessible third-party stream counts.
- The inspected workspace contains no application modules or test suite, so there is no existing test prior art to cite. These are proposed seams approved before publication. No tests have been added or run as part of this product-spec task.

### Out of Scope

- ZANA Music Awards, ZANA Radio, the Music Directory, and the full artist-services ecosystem are not first-release deliverables.
- A full music-streaming service with universal playback rights is not part of the first release. In-app playback is limited to specifically authorized music; external links cover other entries.
- Exact chart percentages, vote counts or cadence, fraud thresholds, measurement-window boundaries, and Friday release time are not specified by discovery and must not be invented in implementation.
- Unverified external platform statistics, fabricated audience or stream counts, pay-to-win rankings, and undisclosed sponsored chart positions are prohibited.
- The exact eligibility test for borderline collaborations and the evidence checklist for artist verification require operational policy before those cases are adjudicated.
- Exact subscription tiers, prices, campaign packages, advertising formats, payment providers, and revenue rollout order are not specified.
- Specific legal terms, retention periods for identity evidence, privacy schedules, and jurisdiction-by-jurisdiction compliance requirements were not decided in discovery and require appropriate policy work before launch.

### Further Notes

- This specification synthesizes the user's supplied record of decisions Q1-Q40 and the explicit first-release scope in the request. It does not reopen product discovery.
- Decisions intentionally preserved without invented detail include chart weights pending data-source and fraud research; exact voting limits and fraud thresholds; precise weekly measurement boundaries and Friday release time; the set of verification-gated artist features; and monetization packaging.
- The ordering of genre charts, artist rankings, advanced social features, full editorial operations, artist dashboards, and artist promotions relative to the first release was not established. The spec prioritizes the explicitly named first-release scope and records these other approved directions for later sequencing.
- The workspace currently contains the project skill configuration but no application source code, database schema, or existing tests. Implementation modules and detailed API/database contracts should be determined from the architecture work without changing these product decisions.
- Language-specific content and translations must be reviewed for fluent English, Shona, and Ndebele. The product supports the languages; this specification does not attempt to supply translations.
