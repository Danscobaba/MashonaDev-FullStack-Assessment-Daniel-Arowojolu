export const routeSegments = {
  auth: {
    login: 'login',
    register: 'register',
  },
  dashboard: {
    home: 'dashboard',
    shipments: 'shipments',
    services: 'our-services',
    notifications: 'notifications',
    wallet: 'wallet',
    addresses: 'my-addresses',
    invite: 'invite-and-earn',
    help: 'help-center',
  },
} as const;

export const routePaths = {
  home: '/',
  auth: {
    login: `/${routeSegments.auth.login}`,
    register: `/${routeSegments.auth.register}`,
  },
  dashboard: {
    home: `/${routeSegments.dashboard.home}`,
    shipments: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.shipments}`,
    services: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.services}`,
    notifications: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.notifications}`,
    wallet: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.wallet}`,
    addresses: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.addresses}`,
    invite: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.invite}`,
    help: `/${routeSegments.dashboard.home}/${routeSegments.dashboard.help}`,
  },
} as const;
