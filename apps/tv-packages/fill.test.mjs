import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { fill, placeholders } from './fill.mjs';

const config = JSON.parse(readFileSync(new URL('./tv.config.json', import.meta.url), 'utf8'));

describe('TV packages', () => {
  it('fills every template with no placeholder left and valid webOS JSON', () => {
    const values = placeholders(config);
    for (const platform of ['tizen', 'webos']) {
      const dir = new URL(`./${platform}/`, import.meta.url);
      for (const file of readdirSync(dir).filter((f) => !f.endsWith('.png'))) {
        const out = fill(readFileSync(new URL(file, dir), 'utf8'), values);
        expect(out).not.toMatch(/__[A-Z_]+__/);
        if (file === 'appinfo.json') expect(JSON.parse(out).main).toBe('index.html');
        if (file === 'config.xml')
          expect(out).toContain(`<tizen:content src="${values.__URL__}"/>`);
      }
    }
  });

  it('refuses a plain-http address and odd versions', () => {
    expect(() => placeholders({ ...config, url: 'http://tamrakids.com/' })).toThrow();
    expect(() => placeholders({ ...config, version: '1.0' })).toThrow();
  });

  it('rejects unknown placeholders', () => {
    expect(() => fill('__NOPE__', placeholders(config))).toThrow();
  });
});
