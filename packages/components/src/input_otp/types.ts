export interface InputOTPProps {
    /**
     * 验证码位数
     */
    length?: number,
    /**
     * 验证码内容
     */
    modelValue?: string,
    /**
     * 验证
     * 可以是一个函数，返回 boolean 或 Promise<boolean>，或者是一个字符串类型用于内置校验
     */
    validate?: ((code: string) => boolean | Promise<boolean>) | 'numeric' | 'alphabet' | 'alphanumeric'
}

export interface InputOTPEmits {
    (e: 'update:modelValue', value: string): void,
    (e: 'complete', value: string): void

}