# Decks

| Deck | Layer | Structure |
|---|---|---|
| `S4HANA_Security_End_to_End` | S/4HANA | Seven jobs, six front doors, three editions (older format and headline) |
| `HANA_Security_End_to_End` | HANA DB | Account → Role → Privilege → Object → Evidence |
| `SAP_BTP_Security_End_to_End` | BTP | Tenant → Identity → Role → Connect → Evidence |
| `SAP_GRC_IAG_Security_End_to_End` | GRC + IAG | Rules → Analyze → Request → Emergency → Review |
| `SAP_Security_Fundamentals` | Overview | Fundamentals deck; speaker notes in `writing/series-scripts/` |

Each end-to-end deck has speaker notes. `archive/` holds earlier editions.
HANA and BTP are rebuilt with `npm run build`. The GRC/IAG and S/4HANA decks have no builder in this repo.
