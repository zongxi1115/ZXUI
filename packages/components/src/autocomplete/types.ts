export interface AutocompleteProps {
    /**
     * 输入框内容
     */
    modelValue: string,
    /**
     * 自动完成建议列表
     */
    suggestions?: string[]
}
export interface AutocompleteEmits {
    (e: 'update:modelValue', value: string): void,
    (e: 'select', value: string): void
}