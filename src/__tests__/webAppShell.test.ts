import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const publicDir = join(__dirname, '..', '..', 'public');
const html = readFileSync(join(publicDir, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(join(publicDir, 'manifest.json'), 'utf8')) as {
  name: string;
  short_name: string;
  display: string;
  icons?: unknown[];
};

describe('web app shell', () => {
  it('extends the page under the iPhone status bar', () => {
    expect(html).toMatch(/name="viewport"[\s\S]*?viewport-fit=cover/);
    expect(html).toContain('name="apple-mobile-web-app-capable" content="yes"');
  });

  it('leaves out the deprecated iOS status bar style', () => {
    expect(html).not.toContain('apple-mobile-web-app-status-bar-style');
  });

  it('names the Home Screen app Pocket ledger', () => {
    expect(html).toContain('name="apple-mobile-web-app-title" content="Pocket ledger"');
    expect(manifest.name).toBe('Pocket ledger');
    expect(manifest.short_name).toBe('Pocket ledger');
    expect(manifest.display).toBe('standalone');
  });

  it('ships no app icon images', () => {
    expect(html).toContain('<link rel="icon" href="data:," />');
    expect(html).not.toContain('apple-touch-icon');
    expect(manifest.icons).toBeUndefined();
    expect(existsSync(join(publicDir, 'apple-touch-icon.png'))).toBe(false);
    expect(existsSync(join(publicDir, 'favicon.ico'))).toBe(false);
  });
});
