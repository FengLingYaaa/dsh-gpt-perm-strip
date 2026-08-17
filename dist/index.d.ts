import { Config, resolvePluginConfig } from './config.js';
import { isGptSeries, resolveRoute } from './detect-gpt.js';
import type { PluginConfig, PluginContextLike, ResolvedPluginConfig } from './types.js';
export declare const name = "gpt-perm-strip";
export declare const inject: string[];
export { Config };
export type { PluginConfig, ResolvedPluginConfig };
export { isGptSeries, resolveRoute, resolvePluginConfig };
export { isStrictlyWider, stripUnnecessaryPermissions } from './strip.js';
/** Cordis plugin entry: wrap tool execute so GPT's leftover permission args never reach escalation checks. */
export declare function apply(ctx: PluginContextLike, rawConfig?: PluginConfig): void;
//# sourceMappingURL=index.d.ts.map