# Decks

| Deck | Layer | Structure |
|---|---|---|
| `S4HANA_Security_End_to_End` | S/4HANA | Seven jobs, six front doors, three editions (current format) |
| `HANA_Security_End_to_End` | HANA DB | Account → Role → Privilege → Object → Evidence |
| `SAP_BTP_Security_End_to_End` | BTP | Tenant → Identity → Role → Connect → Evidence |
| `SAP_GRC_IAG_Security_End_to_End` | GRC + IAG | Rules → Analyze → Request → Emergency → Review |
| `SAP_Security_Fundamentals` | Overview | Fundamentals deck; speaker notes in `writing/series-scripts/` |

Each end-to-end deck has speaker notes. `archive/` holds earlier editions.
HANA, BTP and S/4HANA are rebuilt with `npm run build`. The GRC/IAG deck has no full builder (the original was lost). Its landscape-note slide is built by `src/decks/build_grc_note.js` and inserted by `src/decks/add_grc_note.py`; the PPTX is the source of truth.
