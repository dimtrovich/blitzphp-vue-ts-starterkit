import prettier from 'eslint-config-prettier';
import vue from 'eslint-plugin-vue';

import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';

export default defineConfigWithVueTs(
    vue.configs['flat/essential'],
    vueTsConfigs.recommended,
    {
        ignores: ['vendor', 'node_modules', 'public'],
    },
    {
        rules: {
            '@typescript-eslint/no-explicit-any': 'off',
			'brace-style': [2, '1tbs'],
			camelcase: ['error', { ignoreDestructuring: true, ignoreGlobals: true, ignoreImports: true }],
			'comma-dangle': ['error', 'always-multiline'],
			'curly': [1, 'all'],
			'no-else-return': ['error', { allowElseIf: false }],
			'no-empty': ['error', { allowEmptyCatch: true }],
			'no-empty-function': ['error'],
			'no-mixed-operators': [
				'error',
				{
					'allowSamePrecedence': true,
					'groups': [
						['&', '|', '^', '~', '<<', '>>', '>>>'],
						['==', '!=', '===', '!==', '>', '>=', '<', '<='],
						['&&', '||'],
						['in', 'instanceof'],
					],
				},
			],
			'object-shorthand': ['error', 'always', { avoidExplicitReturnArrows: true, avoidQuotes: true }],
			'prefer-const': ['error', { destructuring: 'all' }],
			// 'prefer-destructuring': ['error', { 'array': false, 'object': true }, { enforceForRenamedProperties: true }],
			'prefer-object-spread': 'error',
			semi: ['error', 'never'],
			'sort-imports': ['error', { allowSeparatedGroups: true, ignoreCase: true }],
			'sort-keys': ['error', 'asc', { caseSensitive: false, natural: true }],
			'sort-vars': ['error', { ignoreCase: true }],
			'vue/comma-dangle': ['error', 'always-multiline'],
            'vue/multi-word-component-names': 'off',
        },
    },
    prettier,
);
