# Data and scientific limitations

## Provenance

The single runtime snapshot is `data/elements.json`. Both static and server modes start from it (unless an operator explicitly chooses a custom backend seed). The identical former `elements.seed.json` was removed; the original snapshot is retained in Git history. The upstream snapshots in this directory are provenance inputs, not alternative runtime datasets.

Each element contains `dataSource` and `sourceUrl` describing the imported source snapshot. They are not property-by-property independent citations. Current repository source labels identify PubChem PUG REST, PeriodicTableOfElements.org and RDKit-derived isotope/radius baselines. Source versions and rights for all historical imported fields are not fully established; no independent scientific certification is claimed.

Reference sources:

- [PubChem periodic table](https://pubchem.ncbi.nlm.nih.gov/periodic-table/) and [PUG REST snapshot](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON).
- [IUPAC periodic table](https://iupac.org/what-we-do/periodic-table-of-elements/), [CIAAW standard atomic weights](https://ciaaw.org/atomic-weights.htm), [NIST periodic table](https://www.nist.gov/pml/periodic-table-elements).
- [OpenStax: phase changes](https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes) and [ASHRAE: cryogenics](https://handbook.ashrae.org/Handbooks/R26/SI/r26_ch47/r26_ch47_si.aspx), for pressure-sensitive phase behavior.
- [OpenStax: development of quantum theory](https://openstax.org/books/chemistry/pages/6-3-development-of-quantum-theory), for the distinction between Bohr-like shell illustrations and orbital probability distributions.

## Interpretation

- Kelvin temperatures, atomic mass in u (including representative isotope masses where appropriate), radii in pm, and first ionization energy in kJ/mol are displayed according to the existing snapshot field conventions. Density and other properties are source-dependent and not normalized to one universal measurement condition. Null is unavailable, not zero.
- The phase estimate assumes ordinary pressure and only uses a simple threshold model for ordinary cases. Carbon and arsenic do not receive a made-up normal-pressure liquid interval; helium is not labeled solid from a melting point measured under different pressure. Other pressure-dependent cases may require further domain review. Where thresholds are not usable, the source room-temperature label may be shown within 5 K of 298.15 K, otherwise unknown. A predicted source state remains labeled as such in the current React UI.
- Phase labels at exact melting/boiling thresholds are a display convention, not a physical assertion of a single phase at equilibrium. The API retains its English phase enum and source prediction flag for compatibility.
- The atom view shows schematic shells, illustrative motion, and a capped number of nucleon markers for rendering; positions, velocities, scales and orbital shapes are not computed quantum-mechanically. The displayed proton/electron counts and representative isotope information are separate from the drawing.
- Quizzes assess a small set of factual questions and do not establish professional or scientific competence. Compound examples are predefined educational examples.

## Validation and remaining work

Automated validation checks 118 unique atomic numbers and symbols, neutral-atom shell counts, source fields, nullable fields, and backend/frontend phase parity. These are consistency checks, not a full external fact-check of all scientific properties.

Independent review of Persian terminology, field-level provenance, source licenses and all numerical properties remains open. Do not silently fill missing values. For corrections, document the element, field, reference, measurement conditions and uncertainty in a reviewable commit.
