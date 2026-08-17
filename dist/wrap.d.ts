import type { LoggerLike, PluginContextLike, ResolvedPluginConfig, SandboxPolicyLike, ToolLike, ToolRuntimeLike } from './types.js';
export interface Stripper {
    (args: unknown, exec: unknown): unknown;
}
export declare function createStripper(config: ResolvedPluginConfig, sandboxPolicy: SandboxPolicyLike | undefined | (() => SandboxPolicyLike | undefined), logger: LoggerLike | undefined): Stripper;
export declare function wrapToolDefinition(definition: ToolLike | undefined, stripper: Stripper): ToolLike | undefined;
export declare function wrapVisibleTools(tools: ToolRuntimeLike, stripper: Stripper): number;
export declare function installRegisterWrapper(tools: ToolRuntimeLike, stripper: Stripper): () => void;
export declare function installToolHooks(ctx: PluginContextLike, stripper: Stripper): void;
//# sourceMappingURL=wrap.d.ts.map