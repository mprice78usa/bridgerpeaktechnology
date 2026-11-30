// Placeholder jobsite photos supplied by the owner. Third-party company signage has been
// blurred. To replace a photo, drop the new file in src/assets/photos/ and update the
// import below — every page that uses it picks up the change.
import trailerMastMount from '../assets/photos/trailer-mast-mount.jpg';
import tripodAtDusk from '../assets/photos/tripod-at-dusk.jpg';
import portablePowerSetup from '../assets/photos/portable-power-setup.jpg';
import remoteSiteTailgate from '../assets/photos/remote-site-tailgate.jpg';
import trailerNetworkRack from '../assets/photos/trailer-network-rack.jpg';

export const photos = {
  trailerMastMount: {
    src: trailerMastMount,
    alt: 'Satellite terminal on a steel mast bracketed to a job trailer, with snow-capped mountains behind the site',
  },
  tripodAtDusk: {
    src: tripodAtDusk,
    alt: 'Satellite terminal on a tripod outside a job site office at dusk, with a steel-frame building going up behind',
  },
  portablePowerSetup: {
    src: portablePowerSetup,
    alt: 'Satellite terminal on a folding table, powered by a portable battery station next to work gloves and a tape measure',
  },
  remoteSiteTailgate: {
    src: remoteSiteTailgate,
    alt: 'Satellite terminal and battery station on a truck tailgate at a remote excavation site in the mountains',
  },
  trailerNetworkRack: {
    src: trailerNetworkRack,
    alt: 'Satellite terminal on a ground stand beside a job trailer, with a rack-mounted mobile network kit inside the doorway',
  },
} as const;

export type PhotoKey = keyof typeof photos;
