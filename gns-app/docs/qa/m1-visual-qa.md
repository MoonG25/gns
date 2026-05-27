# M1 Visual QA

Representative Storybook captures recorded on 2026-05-27.

## Captures

- Desktop button primary: [storybook-desktop-button-primary.png](/Users/gloz/Documents/gns/gns-app/docs/qa/m1/storybook-desktop-button-primary.png)
- Tablet segmented control: [storybook-tablet-segmented-control.png](/Users/gloz/Documents/gns/gns-app/docs/qa/m1/storybook-tablet-segmented-control.png)
- Mobile modal sheet: [storybook-mobile-modal-sheet.png](/Users/gloz/Documents/gns/gns-app/docs/qa/m1/storybook-mobile-modal-sheet.png)

## Notes

- Desktop `UI/Button/Primary` renders with the expected notch silhouette, mono label, and enough empty canvas around it for future docs examples.
- Tablet `UI/SegmentedControl/Default` keeps three options on one row without clipping and preserves the active contrast state.
- Mobile `UI/Modal/Sheet Mode` renders as a bottom sheet with handle, title, and close affordance visible in dark theme.
- Storybook's own in-product promo card appears over the lower portion of the mobile capture. The component itself is still visible, but this is one reason the exhaustive all-story viewport sweep remains a follow-up.
