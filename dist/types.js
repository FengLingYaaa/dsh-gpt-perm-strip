/** Closed DSH sandbox ladder. Must stay aligned with `@deepseek-ai/dsh-sandbox`. */
export const SANDBOX_MODES = ['read-only', 'workspace-write', 'danger-full-access'];
/**
 * What a call whose effective mode is the key may escalate TO.
 * Copied from DSH `WIDER_MODES`: the request must be *strictly* wider.
 */
export const WIDER_MODES = {
    'read-only': ['workspace-write', 'danger-full-access'],
    'workspace-write': ['danger-full-access'],
    'danger-full-access': [],
};
//# sourceMappingURL=types.js.map