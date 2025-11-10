export interface InputProps {
    /**
     * 输入框内容
     */
    content?: string,
    /**
     * 输入框占位提示文字
     */
    placeholder?: string
}

export interface InputEmits {
    (e: 'update:content', value: string): void
}