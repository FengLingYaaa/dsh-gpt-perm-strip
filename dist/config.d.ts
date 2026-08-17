import type { PluginConfig, ResolvedPluginConfig } from './types.js';
/** Normalize user config and apply defaults. */
export declare function resolvePluginConfig(raw: PluginConfig | undefined): ResolvedPluginConfig;
/**
 * Standard Schema v1 so Cordis can validate the plugin row.
 * Avoids a hard schemastery runtime dependency.
 */
export declare const Config: {
    '~standard': {
        version: 1;
        vendor: string;
        validate(value: unknown): {
            value: {
                injectPrompt: boolean;
                logStrips: boolean;
                includeOpenAiReasoning: boolean;
                extraModelPatterns: readonly string[];
            };
            issues?: undefined;
        } | {
            issues: {
                message: string;
                path: (string | number)[];
            }[];
            value?: undefined;
        };
    };
};
//# sourceMappingURL=config.d.ts.map