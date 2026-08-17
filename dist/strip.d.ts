import { type GptDetectConfig, type SandboxMode, type SandboxPolicyLike, type StripDecision, type ToolExecLike } from './types.js';
export declare function isSandboxMode(value: unknown): value is SandboxMode;
export declare function isStrictlyWider(effective: SandboxMode, requested: string): boolean;
export declare function readRequestedMode(args: Record<string, unknown>): {
    key: string;
    mode: string;
} | undefined;
export declare function resolveEffectiveMode(exec: ToolExecLike, sandboxPolicy: SandboxPolicyLike | undefined): SandboxMode | undefined;
/**
 * Drop permission fields that DSH would reject because they are not strictly
 * wider than the current session. Genuine escalations are left untouched.
 */
export declare function stripUnnecessaryPermissions(args: unknown, exec: ToolExecLike, config: GptDetectConfig, sandboxPolicy: SandboxPolicyLike | undefined): StripDecision;
//# sourceMappingURL=strip.d.ts.map