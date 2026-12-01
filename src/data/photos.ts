// Placeholder jobsite photos supplied by the owner. Third-party company signage has been
// blurred. To replace a photo, drop the new file in src/assets/photos/ and update the
// import below — every page that uses it picks up the change.
import trailerMastMount from '../assets/photos/trailer-mast-mount.jpg';
import tripodAtDusk from '../assets/photos/tripod-at-dusk.jpg';
import portablePowerSetup from '../assets/photos/portable-power-setup.jpg';
import remoteSiteTailgate from '../assets/photos/remote-site-tailgate.jpg';
import trailerNetworkRack from '../assets/photos/trailer-network-rack.jpg';
import rackWalkthrough from '../assets/photos/rack-walkthrough.jpg';
import wifiHeatmapSurvey from '../assets/photos/wifi-heatmap-survey.jpg';
import ceilingAccessPoint from '../assets/photos/ceiling-access-point.jpg';
import managedNetworkRack from '../assets/photos/managed-network-rack.jpg';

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
  rackWalkthrough: {
    src: rackWalkthrough,
    alt: 'Network technician pointing out equipment in a server rack to a colleague reviewing it on a laptop beside a floor plan',
  },
  wifiHeatmapSurvey: {
    src: wifiHeatmapSurvey,
    alt: 'Laptop showing a Wi-Fi coverage heatmap over an office floor plan, with a survey equipment case beside it',
  },
  ceilingAccessPoint: {
    src: ceilingAccessPoint,
    alt: 'Ceiling-mounted wireless access point in a commercial office with glass-walled meeting rooms',
  },
  managedNetworkRack: {
    src: managedNetworkRack,
    alt: 'Network rack with a Fortinet firewall, Peplink router and patched switches, with a Wi-Fi heatmap on a screen in the office behind',
  },
} as const;

export type PhotoKey = keyof typeof photos;
