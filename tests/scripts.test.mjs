import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { parse } from 'espree';

function inspect(source) {
  const { body } = parse(source, { ecmaVersion: 2022, sourceType: 'script' });
  const mains = body.filter(node => node.type === 'FunctionDeclaration' && node.id.name === 'main');
  assert.equal(mains.length, 1, 'Expected one top-level main function');
  const config = body.filter(node => node.type === 'VariableDeclaration')
    .flatMap(node => node.declarations).find(node => node.id.name === 'CONFIG');
  assert.equal(config?.init?.type, 'ObjectExpression', 'Expected a CONFIG object');
  const preview = config.init.properties.find(node =>
    (node.key?.name ?? node.key?.value) === 'PREVIEW_MODE');
  if (preview) assert.equal(preview.value.value, true, 'PREVIEW_MODE must default to true');
}

const files = readdirSync('scripts', { recursive: true }).filter(file => /\.(js|gs)$/.test(file));
assert.ok(files.length > 0, 'No scripts discovered');
for (const file of files) {
  test(file, () => inspect(readFileSync(join('scripts', file), 'utf8')));
}

test('Apps Script manifest declares the service used by the feed fetcher', () => {
  const path = 'scripts/merchant-center-feed-fetch/apps-script/appsscript.json';
  const manifest = JSON.parse(readFileSync(path, 'utf8'));
  assert.equal(manifest.runtimeVersion, 'V8');
  assert.ok(manifest.dependencies.enabledAdvancedServices.some(
    service => service.serviceId === 'merchantapi' && service.userSymbol === 'MerchantApiDataSources'
  ));
});

test('rejects live defaults and missing entry points without executing the source', () => {
  assert.throws(() => inspect('const CONFIG = { PREVIEW_MODE: false }; function main() {}'), /PREVIEW_MODE/);
  assert.throws(() => inspect('const CONFIG = {};'), /main function/);
});
