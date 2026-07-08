import config from '../../data/config.json';

export const buildName = config.buildName;
export const components = config.components;

export function findComponent(category) {
  return components.find((c) => c.category === category);
}
