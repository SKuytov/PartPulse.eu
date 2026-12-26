# PartPulse activation audit

## Scope
Source inspection and automated markup checks, not browser rendering or a security audit.
The public homepage previously served older content than main. No server deployment is configured by this change.
Original logo, twin, 3D viewer, contact and existing video are preserved.
Generated video/PDF are not uploaded or linked.
The earlier makeover-v2 CSS/JS are superseded by activation.css/activation.js for the new sections.

## Automated checks

### index.html
- Hero, role cards, pricing, editable ROI scenario, metadata and application offers integrated.
- Original logo retained; local asset references and duplicate IDs checked.
- SAP/API messaging retained.
- Remaining legacy-price matches: []

### bg/index.html
- Hero, role cards, pricing, editable ROI scenario, metadata and application offers integrated.
- Original logo retained; local asset references and duplicate IDs checked.
- SAP/API messaging retained.
- Remaining legacy-price matches: []

## Release limitations
- Run desktop/mobile browser and keyboard tests before deployment.
- No accessibility certification, performance benchmark or full product capability audit is claimed.
- Existing twin and 3D interactions must be manually tested.
- Inspect remaining legacy price matches above before merging.
- Deploy the repository root to the actual website document root; an old /NEW/ directory is not automatically updated.
- No hosting credentials or production deployment are used by this workflow.