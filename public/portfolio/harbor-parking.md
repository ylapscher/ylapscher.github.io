# Harbor Parking

Replaced a building's WhatsApp parking thread with a live availability board and reservations.

- Live site: https://parking.lapscher.com/
- Author: Joe Lapscher
- Case study: https://lapscher.com/portfolio/harbor-parking

## Context and problem

A residential community was managing shared parking spaces through a chaotic WhatsApp group. Messages got lost, double-bookings occurred, and new residents had no way to understand availability.

## Constraints and stakes

The solution needed to be simpler than the WhatsApp group it replaced. Residents of all technical abilities needed to adopt it, and it had to handle real-time availability updates.

## Discovery and insight

The core problem wasn't communication—it was visibility. Residents needed a single source of truth for parking availability that updated in real-time without constant messaging.

## Options, tradeoffs, and decisions

Evaluated calendar-based solutions vs. custom build. Chose to build a custom solution for better UX and to handle the specific reservation rules of the community.

## Solution and execution

Built a live garage map where residents share their spot for a time window and neighbors claim it in two taps. A building admin verifies every resident and spot before they can take part, and a Postgres constraint makes double-booking impossible rather than merely unlikely. Residents and managers can try it all in a seeded demo before signing up.

## Outcomes

The WhatsApp group activity dropped significantly as residents adopted the new system. Double-bookings were eliminated and new residents onboard easily.

## Lessons

Sometimes the best solution is removing communication rather than improving it. A well-designed system can replace hundreds of daily messages with a single glance at a dashboard.
