export const siteUrl = 'https://kkcoaching.fit';
export const businessId = siteUrl + '/#business';
export const personId = siteUrl + '/#kacper-kaszowski';
export const locationId = siteUrl + '/#jd-gyms-cwmbran-training-location';

// Keep the original fragment IDs while linking to canonical URLs with trailing slashes.
export function serviceIdentity(path: string) {
  const route = path.replace(/\/+$/, '');
  const local = route.endsWith('/personal-training-cwmbran') || route.endsWith('/hybrid-coaching');
  return {
    '@type': 'Service',
    '@id': siteUrl + route + '#service',
    url: siteUrl + route + '/',
    provider: { '@id': businessId },
    ...(local ? {
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceLocation: { '@id': locationId }
      }
    } : {})
  };
}
