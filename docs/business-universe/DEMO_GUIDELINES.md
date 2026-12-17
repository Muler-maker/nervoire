# Demo guidelines

## The rule
**Every visible detail must have meaning.** If it appears, even small or for a moment, it is believable business information from this universe.

Never use: filler bars or "lorem" lines, scribbles, random numbers or IDs, unrelated notifications, decorative documents, contradictions, or invented performance claims (savings, ROI, "x% faster").

## Permanent principles

**Every visible detail must have meaning.**
All documents, records, quantities, names, timestamps and notifications belong to one coherent fictional business.

**Animate the presentation, not the business facts.**
Business values and statuses change as coherent states, never through invented intermediate values.
Before reservation: 52 in stock, 0 reserved, 52 available. After reservation: 52 in stock, 40 reserved, 12 available.
Never show, for example, 31 reserved and 21 available while stating that 40 units have been reserved.

**Before presents information. After presents understanding and action.**
Raw source documents never contain the interpretation the system is supposed to produce: no highlighted
restrictions, warnings, validation marks, annotations or completed actions in a "before" or "manual" state.
The visitor who reads the sources closely can find the issue themselves; the "after" state names it.

**Rich in detail. Simple to experience.**
The commercial benefit is clear at a glance; a closer look reveals authentic, consistent business logic.

Do not invent new entities, business rules or performance statistics unnecessarily. All demonstration
information stays fictional, synthetic and independently developed.

**Recurring customers, different problems.**
The same business and customers recur, but each demonstration tells a different business problem and solution. Westbrook's open site review is Chapter 1's story; later demonstrations keep it unresolved and in the background.

**Visitor-made records are never canonical.**
Anything a visitor creates in an interactive demo (demo orders, requests) is temporary, clearly labelled as a demo, kept in the browser only and never changes established records.

**Historical, estimated and hypothetical stay distinct.**
Completed orders have historical figures; open orders have estimates; visitor scenarios are hypothetical and labelled as such. A scenario never changes a recorded or estimated value.

## Two levels
- **At a glance:** the business benefit is obvious.
- **Up close:** the details hold together as one coherent story.
Supporting detail rewards curiosity; it never competes with the main point.

## Before adding anything
1. Is it in `MASTER_DATA.json`? If not, add it there first, marked `extension`.
2. Does it fit the timeline? Nothing on screen may refer to something nobody could know yet (e.g. no note about MD-2048 before 09:42).
3. Does it respect `BUSINESS_RULES.md`? In particular: reserved ≠ shipped, provisional ≠ confirmed, and the SA-17 site review stays open.
4. Is it secondary where it should be? The current story's focal point stays the focal point.

## Honesty
- Synthetic data only. No real employer interfaces, documents, customers, rules, code or data.
- Meridian Medical is never presented as a Nervoire client, and demos are never presented as finished client engagements.
- Every interactive demo shows "Illustrative scenario · Synthetic data".
- Illustrative actions (e.g. "Review site") must not look like they perform a real transaction.

## Visual system
Ink Navy #172C3A · Slate Blue #527D91 · Glacier #DCE8EC · Terracotta #DE8067 (focus, exceptions, the one thing that needs a person) · Porcelain #F7F6F2. Clash Display for headlines, Satoshi for everything else.

## Known source note
The brief refers to a "Remotion source". The hero film is not Remotion: it is a small custom HTML/JS film runtime (`src/components/hero/film/`) ported from the Claude Motion artifact. The scene files there are the source of truth.
