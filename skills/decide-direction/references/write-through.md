# Write through

*A part of decide (`../SKILL.md`), read after the marks of a later run, where `AGENTS.md` links the concept. It writes the plan's part of what the session decided, so that no other step has to, and only the files "Reads and writes" lists in `../SKILL.md`.*

**The plan's part,** as the session decided it, each document with a change-log row that names the session's decisions:
- **A new story,** from [the MVP's template](../../write-concept/assets/mvp.md), under the next id: its line, its text and its "Done when". A detail that the decisions leave open ends its text as `Open for its task's design: <each choice>.`, for design task to ask.
- **A story moved, dropped or estimated again,** as that template says: a moved one keeps its heading, with its pointer line, and sits whole in its new file.
- **The roadmap:** each milestone's list, its sum, and the plan's line.
- **The modules:** each new MVP story's id in its module's Stories cell in `docs/ARCHITECTURE.md`, in the nearest module where none names its work. A new module, or a stack replaced, is the architecture step's.
- **The overview,** made again in place by [the kit](../../method/references/artifacts.md), keeping its rows and adding one, then the wrap.

**Then the sync,** for the session's decisions, with the impact's documents as its list. It leaves the plan as you wrote it.

**Then the checks:** `node <the method's folder>/scripts/check-plan.mjs <the project's folder>`, then `check-architecture.mjs`. Fix each fault your writes made, and name the others in a line, since a plan of an older shape has faults of its own.

Done when the plan says what was decided, and no fault your writes made is left.
