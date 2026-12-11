declare module '*.jsx' {
    const Component: any
    export default Component
    /**
     * Added by scripts/bind-cms.mjs. Assigns CMS values (keyed by Framer field
     * id) into the component's stubbed module-level bindings. Call immediately
     * before rendering the component.
     */
    export function __bindCmsFields(values: Record<string, unknown>): void
    export const __cmsFieldIds: string[]
}
