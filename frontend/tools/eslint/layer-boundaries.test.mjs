import { RuleTester } from 'eslint';
import { after, describe, it } from 'node:test';
import { resolve } from 'node:path';
import rule from './layer-boundaries.mjs';

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.afterAll = after;

const at = (path) => resolve('src', path);
const gyms = at('app/features/gyms/gym.service.ts');

new RuleTester().run('layer-boundaries', rule, {
  valid: [
    { filename: gyms, code: "import './gym.model';" },
    { filename: gyms, code: "import '../../core/http/api-error';" },
    { filename: gyms, code: "import '../../shared/models/gym.model';" },
    { filename: at('app/app.routes.ts'), code: "import('./features/gyms/gyms.routes');" },
    {
      filename: at('environments/environment.mock.ts'),
      code: "import '../mocks/mock-api.interceptor';",
    },
    { filename: at('mocks/a.ts'), code: "import './b';" },
  ],
  invalid: [
    {
      filename: gyms,
      code: "import '../equipment/equipment.service';",
      errors: [{ messageId: 'crossFeature' }],
    },
    {
      filename: at('app/core/a.ts'),
      code: "export * from '../features/gyms/gym.service';",
      errors: [{ messageId: 'direction' }],
    },
    {
      filename: at('app/shared/a.ts'),
      code: "import '../core/a';",
      errors: [{ messageId: 'direction' }],
    },
    {
      filename: at('app/core/a.ts'),
      code: "import('../../mocks/mock-api.interceptor');",
      errors: [{ messageId: 'mocks' }],
    },
    {
      filename: at('app/app.config.ts'),
      code: "import '../mocks';",
      errors: [{ messageId: 'mocks' }],
    },
    {
      filename: at('app/app.config.ts'),
      code: "import '../environments/environment.mock';",
      errors: [{ messageId: 'mocks' }],
    },
  ],
});
