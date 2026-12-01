// Files live in /public/assets and are copied as-is into the build.
export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`;
export const charSrc = (name) => asset(`char/${name}.png`);
