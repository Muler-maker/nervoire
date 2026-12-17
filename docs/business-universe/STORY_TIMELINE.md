# Story timeline

## Chapter 1 — The delivery change (hero film; established)

| When | What happens | Hero chapter |
|---|---|---|
| Before 09:42 | A normal busy morning. On the desk: today's stock sheet (IP-200: 52 in stock, 0 reserved), SA-17 page on delivery sites, Daniel Okafor's pricing email from yesterday, reminder "Call Westbrook back", a note (Review PO-5512 · Follow up INV-207 · Confirm MD-0932 Fri), route planning for Thursday 08:00, alert "Invoice INV-207 is overdue" | 01 Complexity |
| 09:42 | Mara Lindqvist (Westbrook Hospital) emails: move MD-2048 to Friday · 40 infusion pumps · deliver to the new surgical wing. Alert: "New email · Westbrook" | 01 Complexity |
| 09:42 + | Order, change, items and address are read into a structured "Delivery change" record | 02 Understanding |
| | The record links to the customer (key account since 2021), agreement SA-17 (two approved sites), Route 3 Thursday (Truck 2, 08:00) and IP-200 stock (52) | 03 Integration |
| | Stock validated, 40 reserved (12 free). Task "Reserve 40 pumps" done | 04 Intelligence |
| 09:43 | Route 3 updated: Friday (provisional) | 04 Intelligence |
| 09:44 | Logistics team notified | 04 Intelligence |
| | Contract check: new wing not approved → exception, order "Needs review", workflow 3 of 4 | 04 Intelligence |
| Open | Operations overview: 38 open orders · 6 workflows · 14 due today · 1 to review. Insight: two Friday orders share Route 3 (MD-2048, MD-0932). Priority tasks: Review MD-2048 site (today), Approve PO-5512 restock (Fri) | 05 Clarity |

**End state:** human review of the new site is outstanding. Nothing after this point is established.

**Film presentation (visual clarity round 2, 2026-12-17).** Presentation only; no fact changed and no data was removed from `MASTER_DATA.json`.
- Complexity shows fewer, larger fragments: stock sheet IP-200 / PS-12 / SP-10 (in stock only), SA-17 clause 4 only (no highlight on the raw page), Daniel Okafor's email reduced to its subject and request, the note to two items.
- Intelligence: the rescheduled delivery reads "Route 3, Friday · Provisional"; Thursday's truck and departure time are no longer carried into Friday (consistent with Transformation 01).
- Clarity leads with the three completed actions (stock reserved, delivery rescheduled provisionally, logistics notified) and the MD-2048 exception, shown as a plain "Approval needed" status rather than a "Review site" button. The dashboard figures (38 open orders · 6 workflows · 14 due today · 1 to review), the order list, the Route 3 insight, priority tasks and recent activity remain canonical but are no longer displayed in the film.

## Transformation 01 — Operational efficiency (website section; same moment)
The same request from the employee's side, as two complete states behind one switch. No new events or data.

**Manual work** — five raw sources, nothing interpreted:
- Inbox: Mara Lindqvist, Westbrook Hospital, 09:42, "Delivery change for order MD-2048" (original wording).
- Stock · today: IP-200 52/0/52, PS-12 18/4/14, VM-40 9/2/7, SP-10 14/0/14 (no highlighting).
- Route planning · Thursday: Route 3, Truck 2, 08:00, stop MD-2048 · Westbrook Hospital.
- Team chat · Logistics: Dispatch — "Is MD-2048 moving to Friday? Please confirm before we plan Route 3."
- SA-17.pdf: 4. Delivery sites (4.1 Main building, Dock B; 4.2 Outpatient centre, Gate 2; other sites require written approval) · 5. Lead time (standard delivery: 2 working days). Plain contract text.

**Intelligent workflow** — one workspace:
- Delivery change MD-2048 · Needs review · Westbrook Hospital · Mara Lindqvist, request received 09:42 · 40 infusion pumps · Friday · Route 3 · provisional delivery, subject to location approval.
- Handled automatically: Inventory reserved (40 reserved · 12 available · 52 in stock) · Delivery schedule updated (Friday, provisional · Route 3, 09:43) · Logistics notified (Route 3 team informed, 09:44).
- Human review required: Delivery location not approved. New surgical wing is not listed in SA-17. Workflow 3 of 4. Illustrative "Review site".

The truck and departure time are deliberately not carried into Friday: no new assignment is established.

## Transformation 02 — Connected business systems (website section; an ordinary day, same week)
No events: a snapshot of the Operations Workspace built around the existing ERP, CRM and agreements systems.

- **Open orders:** MD-2048 Westbrook Hospital · Friday, provisional · Needs review (unchanged, deliberately secondary) · MD-1187 Northgate Clinic · Monday · On track (selected) · MD-0932 Brookfield Labs · Friday · Scheduled.
- **Selected, MD-1187:** Elena Fischer · SA-24 · Net 30 · excl. VAT · PS-12 ×4 (4/4 reserved) at €162 · IS-120 ×80 packs (80/80 reserved) at €40.50 per 20-pack · discount 10% · −€432 · net €3,888 · Monday · Route 1 · preferred: morning · note: include product codes on delivery documents.
- **Sources:** ERP (order, products, quantities, reservations, delivery and route) · CRM (customer, contact, preference, note) · Agreements (SA-24 prices, discount, terms).

## Transformation 03 — Digital customer experience (website section; interactive, same week)
Elena Fischer's view of Northgate Clinic's Customer Portal. Canonical data shown: MD-1187 (On track, Monday, Route 1 internal only, 4 × PS-12, 80 packs × IS-120, €4,320 list − €432 = €3,888 excl. VAT), SA-24 (EUR, Net 30, 10% on PS-12 and IS-120), morning preference, product-codes note.

- **Order progress (customer view):** Order received ✓ · Stock reserved ✓ (the established reservations) · Dispatch (upcoming) · Delivery, Monday (planned). No dates, carriers or tracking.
- **Documents:** Supply agreement SA-24 (view) · Order summary MD-1187 (view) · Delivery note MD-1187 — *available after dispatch* (not issued, no view). Previews are labelled synthetic.
- **Visitor-generated records** (DEMO-n orders, REQ-DEMO-n requests) exist only in the visitor's browser session, are marked "Submitted — demo", never change MD-1187 and are not canonical events. Reset removes them.
- **Not shown:** other customers' orders, internal CRM notes, Route 1 (an internal routing detail).

## Transformation 04 — Business intelligence (website section; management view, same week)
Management's commercial view of the IS-120 line of Northgate Clinic's open order MD-1187, compared with Northgate's previous completed IS-120 order under SA-24 (extension; no order ID and no calendar date, it simply happened earlier).

| IS-120 line (EUR, excl. VAT) | Previous completed order | MD-1187 (open) |
|---|---|---|
| Quantity (packs) | 60 | 80 |
| Agreed price per pack | 40.50 | 40.50 |
| Unit procurement / assigned cost | 25.50 | 31.50 |
| Line value | 2,430 | 3,240 (+33%) |
| Line gross profit | 900 (historical) | 720 (estimated, −20%) |
| Gross margin | 37.0% | 22.2% |

- **Insight:** Northgate is ordering more infusion sets, but rising procurement costs are eroding profitability under the existing supply agreement.
- **Sources shown:** Sales records · Procurement costs · SA-24 (synthetic records, not a live integration claim).
- **Scenario (visitor-controlled, never canonical):** a hypothetical next order of 80 packs at €40.50; procurement cost from €25.50 to €31.50 in €0.25 steps. €29.25 restores the €900 benchmark (margin 27.8%, still below 37.0%). The suggested decision is to review supplier pricing or alternative sourcing and confirm feasibility; nothing is negotiated or approved.
- **Unchanged:** MD-1187 is still open, stock reserved, delivery Monday; nothing is dispatched or delivered; Westbrook's site review stays open.

## Future perspectives (not built yet)
1. **Operational efficiency** — built as Transformation 01.
2. **Connected business systems** — e.g. ERP, CRM and logistics staying in step for MD-2048.
3. **Digital customer experience** — e.g. Westbrook sees "Friday, provisional, site under review" in a customer portal.
4. **Business intelligence** — built as Transformation 04 (Northgate IS-120 profitability).

Candidate storylines: inventory replenishment (BP-05, PO-5512), purchase order approval (PO-5512), delivery optimisation (combine Route 3 Friday), customer self-service, service management (SA-17 annual maintenance), management reporting. Each new event must be added here with a time and its status.
