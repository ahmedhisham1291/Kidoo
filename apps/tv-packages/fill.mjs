/** Fills the __PLACEHOLDERS__ in the TV package templates from tv.config.json. */
export function placeholders(config) {
  const url = new URL(config.url);
  if (url.protocol !== 'https:') throw new Error('tv.config.json url must use https');
  if (!/^\d+\.\d+\.\d+$/.test(config.version)) throw new Error('version must be x.y.z');
  return {
    __URL__: url.href,
    __ORIGIN__: url.origin,
    __HOST__: url.host,
    __VERSION__: config.version,
    __NAME__: config.name,
    __APP_ID__: config.appId,
    __VENDOR__: config.vendor,
  };
}

export function fill(template, values) {
  const out = template.replace(/__[A-Z_]+__/g, (key) => {
    if (!(key in values)) throw new Error(`unknown placeholder ${key}`);
    return values[key].replace(/[<>&"]/g, '');
  });
  return out;
}
