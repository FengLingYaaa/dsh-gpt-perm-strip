import type { GptDetectConfig, ModelRoute } from './types.js';
/**
 * True only for GPT-series (and optionally OpenAI o-series) routes.
 * Provider-only matching is intentionally omitted: many OpenAI-compatible
 * gateways host GPT, Grok, and DeepSeek under the same provider id.
 */
export declare function isGptSeries(route: ModelRoute | undefined, config: GptDetectConfig): boolean;
/** Read the live route from an agent, preferring the last logged request header. */
export declare function resolveRoute(agent: {
    options?: ModelRoute;
    session?: {
        requestHeader?(): {
            config?: ModelRoute;
        } | undefined;
    };
} | undefined): ModelRoute;
//# sourceMappingURL=detect-gpt.d.ts.map