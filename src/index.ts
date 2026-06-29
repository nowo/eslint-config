import antfu from '@antfu/eslint-config'

// 透传 antfu 的所有命名导出（GLOB_* 常量、combine / interopDefault / renameRules
// 等工具、vue / typescript / yaml 等子配置工厂、各类型）。`export *` 不会带上 antfu
// 的 default，所以本包的默认导出仍是下面的 defineConfig。
export * from '@antfu/eslint-config'

/**
 * @wzo 共享 ESLint 扁平配置 —— 在 antfu 配置的基础上内置本团队风格（4 空格缩进、
 * 单引号、无分号）以及若干规则和 Vue 模板调整。参数与 antfu 完全一致：第一个
 * options 对象透传给 antfu（如 `vue: true`、`ignores`），后面可追加任意数量的
 * 扁平配置对象。
 *
 * @example
 * import defineConfig from '@wzo/eslint-config'
 * export default defineConfig({ vue: true, ignores: ['**\/.nuxt/**'] })
 */
export default function defineConfig(
    ...inlineConfigs: Parameters<typeof antfu>
): ReturnType<typeof antfu> {
    const [options = {}, ...userConfigs] = inlineConfigs
    return antfu(
        {
            stylistic: {
                indent: 4,
                quotes: 'single',
                semi: false,
            },
            lessOpinionated: true,
            typescript: true,
            ...options,
        },
        {
            rules: {
                'no-console': ['warn', { allow: ['error', 'warn'] }],
                'unused-imports/no-unused-vars': ['warn', {
                    vars: 'all',
                    varsIgnorePattern: '^_',
                    argsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                }],
                'curly': ['error', 'multi-line', 'consistent'],
                'style/brace-style': ['error', '1tbs', { allowSingleLine: true }],
                'yaml/indent': 'off',
                // 前两条沿用 antfu 默认（覆盖时需保留，否则会丢失）；最后一条是本团队约定：
                // 禁止直接在正则字面量上调用方法/属性（如 /re/.test(x)），要求先提取为
                // 变量或对象属性再用（re.test(x) / reg.email.test(x)）。
                'no-restricted-syntax': [
                    'error',
                    'TSEnumDeclaration[const=true]',
                    'TSExportAssignment',
                    {
                        selector: 'MemberExpression[object.regex]',
                        message: '不要直接在正则字面量上调用方法/属性，请先提取为变量或对象属性后再使用。',
                    },
                ],
            },
        },
        {
            files: ['**/*.vue'],
            rules: {
                'vue/first-attribute-linebreak': ['warn', { multiline: 'beside' }],
                'vue/html-indent': ['error', 4, { alignAttributesVertically: false }],
                'vue/html-closing-bracket-newline': ['error', {
                    singleline: 'never',
                    multiline: 'never',
                    selfClosingTag: { singleline: 'never', multiline: 'never' },
                }],
                'vue/no-multiple-template-root': 'off',
            },
        },
        ...userConfigs,
    )
}
