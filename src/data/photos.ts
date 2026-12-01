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
import ranchRemoteKit from '../assets/photos/ranch-remote-kit.jpg';
import officeWifiSurvey from '../assets/photos/office-wifi-survey.jpg';
import restaurantCounterAp from '../assets/photos/restaurant-counter-ap.jpg';
import lodgeLobbyAp from '../assets/photos/lodge-lobby-ap.jpg';
import gravelRoadRemoteSite from '../assets/photos/gravel-road-remote-site.jpg';
import trailerRoofInstall from '../assets/photos/trailer-roof-install.jpg';
import trailerSunsetSite from '../assets/photos/trailer-sunset-site.jpg';
import trailerDoorTripod from '../assets/photos/trailer-door-tripod.jpg';
import tailgateSunsetKit from '../assets/photos/tailgate-sunset-kit.jpg';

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
  ranchRemoteKit: {
    src: ranchRemoteKit,
    alt: 'Satellite terminal on a tripod beside a rugged network case and laptop on a ranch, with cattle pens, a utility vehicle and mountains behind',
  },
  officeWifiSurvey: {
    src: officeWifiSurvey,
    alt: 'Technician checking a Wi-Fi coverage heatmap on a rugged tablet beneath a ceiling access point in an open-plan office',
  },
  restaurantCounterAp: {
    src: restaurantCounterAp,
    alt: 'Restaurant counter with a point-of-sale screen and card reader, and a wall-mounted access point on a timber post beside it',
  },
  lodgeLobbyAp: {
    src: lodgeLobbyAp,
    alt: 'Lodge lobby with timber beams, a stone fireplace and front desk, and a ceiling-mounted access point near the entrance',
  },
  gravelRoadRemoteSite: {
    src: gravelRoadRemoteSite,
    alt: 'Pickup truck parked on a gravel road leading across open rangeland to a remote job trailer and excavator below snow-capped mountains',
  },
  trailerRoofInstall: {
    src: trailerRoofInstall,
    alt: 'Technician in a safety harness setting up a satellite terminal on a job trailer roof at sunset, with a steel-frame building going up behind',
  },
  trailerSunsetSite: {
    src: trailerSunsetSite,
    alt: 'Satellite terminal on a wall bracket outside a lit job trailer at sunset, overlooking a muddy construction site with a steel frame and mountains beyond',
  },
  trailerDoorTripod: {
    src: trailerDoorTripod,
    alt: 'Job trailer with its door open on a network rack and plans inside, cabled to a satellite terminal on a tripod outside, with a steel-frame building going up at sunset',
  },
  tailgateSunsetKit: {
    src: tailgateSunsetKit,
    alt: 'Rugged laptop, portable battery and satellite terminal on a truck tailgate at a construction site at sunset, with an excavator and crane behind',
  },
} as const;

export type PhotoKey = keyof typeof photos;
