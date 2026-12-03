# CAREER OS

- [x] Connected dashboard: give students a clear overview of their career journey, progress, and recommended next steps across all eight modules, in a responsive lime-and-ink interface.
- [x] Discover: help students explore their interests, strengths, and potential career paths through a guided discovery experience.
- [x] Roadmap: present a personalized career path with actionable milestones and progress tracking. Four career directions have tailored milestone copy.
- [x] Learn & Upskill: recommend learning resources and skills aligned with the student's chosen career direction. Four official resources are provided per career direction.
- [x] Build & Showcase: let students organize projects and showcase evidence of their skills. Add, edit, delete, and validated external links are supported.
- [x] Opportunities: help students explore relevant competitions, hackathons, scholarships, and career-building events; distinguish example listings from live listings. Search, category filters, and bookmarks are connected.
- [x] Professional Identity: provide an editable student profile that brings together career goals, skills, achievements, and project highlights. A private live preview reflects saved projects.
- [x] Internships & Jobs: offer searchable internship and entry-level job examples with role details and links to official career pages. Sample status is explicit.
- [x] Your AI Career Agent: provide real conversational, personalized guidance informed by the student's goals and career journey, with clear error handling. One live model call returned a valid personalized response. Mocked tests cover empty replies and rate limits.
- [x] Persist student progress, profile, projects, saved opportunities, and chat history for a browser-specific workspace. A real cloud save/load round-trip passed. Unsynced changes survive reloads; local cache and cloud behavior are disclosed. Workspace JSON export is available.
- [x] Event spotlight: highlight December 4, 2026 at ACE Engineering College, Hyderabad, alongside the message 'Think big. Build smart. Create impact.' An all-day calendar download avoids inventing a start time.
- [x] Validate requirements with a read-only review and resolve actionable issues. Review findings addressed: pending sync metadata, server-controlled AI peer throttles/daily safety cap/concurrency guard, field validation limits, and scrollable mobile navigation. HTTP checks passed for every route, health endpoint, favicon, and route manifest; 19 automated tests passed.
- [x] Save the finished application as a checkpoint after final production build. Final TypeScript checks, all 19 tests, and the optimized production build passed.

## Scope notes

This is an anonymous, browser-specific workspace, not account-based cross-device sync. The private professional preview is not a publicly hosted student profile. Opportunities and jobs are clearly labeled illustrative examples with real directory/career-page links, not a live recruitment feed. Orbit uses project-provided AI and does not browse or apply to jobs. Per-instance AI safeguards complement the provider's account-wide allowance; state is stored in the managed database.
