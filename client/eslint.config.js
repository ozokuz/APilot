import { tanstackConfig } from '@tanstack/eslint-config';
import pluginQuery from '@tanstack/eslint-plugin-query';
import pluginRouter from '@tanstack/eslint-plugin-router';
import { importX } from 'eslint-plugin-import-x'
import reactHooks from 'eslint-plugin-react-hooks';
 
export default [
  ...tanstackConfig,
  ...pluginQuery.configs['flat/recommended'],
  ...pluginRouter.configs['flat/recommended'],
  importX.flatConfigs.electron,
  reactHooks.configs.flat['recommended-latest']
]