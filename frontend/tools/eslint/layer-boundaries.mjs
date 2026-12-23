// Enforces the dependency direction between src/app layers:
//   features -> own feature, core, shared
//   core     -> core, shared
//   shared   -> shared
//   mocks    -> imported by environment.mock.ts only
import { dirname, resolve } from 'node:path';

function locate(path) {
  const normalized = path.replaceAll('\\', '/');
  const app = /\/src\/app\/(core|shared|features)(?:\/([^/]+))?/.exec(normalized);
  if (app) return { layer: app[1], feature: app[1] === 'features' ? app[2] : undefined };
  if (/\/src\/mocks\//.test(normalized)) return { layer: 'mocks' };
  return { layer: 'root', isMockEnvironment: normalized.endsWith('/environment.mock.ts') };
}

function violation(from, to) {
  if (to.layer === 'mocks') {
    return from.layer !== 'mocks' && !from.isMockEnvironment ? 'mocks' : undefined;
  }
  if (from.layer === 'features' && to.layer === 'features') {
    return from.feature !== to.feature ? 'crossFeature' : undefined;
  }
  if (from.layer === 'core' && to.layer === 'features') return 'direction';
  if (from.layer === 'shared' && (to.layer === 'features' || to.layer === 'core')) {
    return 'direction';
  }
  return undefined;
}

export default {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      crossFeature:
        "Feature '{{from}}' must not import feature '{{to}}'. Move shared code to core or shared.",
      direction: "'{{from}}' must not import from '{{to}}'.",
      mocks: 'Mocks may only be imported by environment.mock.ts.',
    },
  },
  create(context) {
    const from = locate(context.filename);

    function check(node) {
      const source = node.source;
      if (source?.type !== 'Literal' || typeof source.value !== 'string') return;
      if (!source.value.startsWith('.')) return;
      const to = locate(resolve(dirname(context.filename), source.value));
      const messageId = violation(from, to);
      if (!messageId) return;
      context.report({
        node: source,
        messageId,
        data: { from: from.feature ?? from.layer, to: to.feature ?? to.layer },
      });
    }

    return {
      ImportDeclaration: check,
      ImportExpression: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
    };
  },
};
