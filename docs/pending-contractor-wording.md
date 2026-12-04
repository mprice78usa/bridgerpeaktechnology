# Wording on hold until the contractor registration is confirmed

The owner's Revision V2 brief describes BridgerPeak as a low-voltage contractor. Its launch gate
says not to publish that until the Montana contractor registration and its authorized scope are
verified. Until then the site uses "structured cabling and network infrastructure" instead.

Once the owner confirms, swap these back (most are editable in Pages CMS → Page text):

| Where | Current (on hold) | Brief wording |
|---|---|---|
| Home: search title | Structured Cabling & Network Infrastructure | Low-Voltage & Network Infrastructure |
| Home: Network Infrastructure card | Complete network installations, including structured cabling… | Complete low-voltage and network installations, including structured cabling… |
| Home: partner list, item 2 | Structured cabling and network infrastructure | Low-voltage infrastructure and structured cabling |
| Network infrastructure: search title | Structured Cabling & Network Infrastructure \| Bozeman, MT | Structured Cabling & Low-Voltage Contractor \| Bozeman, MT |
| Network infrastructure: intro | Complete structured cabling and network installations… | Complete low-voltage infrastructure, structured cabling and network installations… |
| Network infrastructure: first card | Structured Cabling | Structured Cabling & Low Voltage |
| Network infrastructure: design card | Cabling system design… | Low-voltage system design… |
| Network infrastructure: cabling closing line | …a complete structured cabling and network infrastructure solution. | …a complete low-voltage and network infrastructure solution. |
| Network infrastructure: partner heading | Your technology infrastructure partner. | Your low-voltage construction partner. |
| Industries: Construction & Development | Temporary jobsite connectivity, structured cabling… | Temporary jobsite connectivity, low-voltage contracting, structured cabling… |
| About: intro | …network infrastructure and connectivity company… | …network infrastructure and low-voltage contracting company… |
| About: accountability | BridgerPeak provides structured cabling, network engineering… | BridgerPeak provides low-voltage infrastructure, network engineering… |
| Footer (code: `SiteFooter.astro`) | jobsite connectivity, structured cabling, network infrastructure… | jobsite connectivity, low-voltage infrastructure, structured cabling… |
| Quote form service label (code: `src/lib/forms.ts`) | Structured cabling installation | Structured cabling / low-voltage installation |

The brief also asks to show the registration details on the About page ("Professional
infrastructure. Local accountability.") once active. Never say "licensed contractor" before then.
