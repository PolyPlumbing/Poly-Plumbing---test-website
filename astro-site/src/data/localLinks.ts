// The ten priority cities, in the order the homepage lists them.
// `href` is set only when the city has a page.
import { cities } from './cities';

const priority = ['Sacramento', 'Roseville', 'Rocklin', 'Folsom', 'Lincoln', 'Antelope', 'Granite Bay', 'El Dorado Hills', 'Citrus Heights', 'Loomis'];

export const areaCities = priority.map((name) => {
  const city = cities.find((c) => c.name === name);
  return { name, href: city ? `/service-areas/${city.slug}/` : null };
});
