export type ButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'link'
export type ButtonSize = 'large' | 'medium' | 'small'
export type ButtonNativeType = 'button' | 'submit' | 'reset'

export interface ButtonProps {
  /**
   * 按钮类型
   * @default 'default'
   */
  type?: ButtonType
  /**
   * 按钮尺寸
   * @default 'medium'
   */
  size?: ButtonSize
  /**
   * 原生 type 属性
   * @default 'button'
   */
  nativeType?: ButtonNativeType
  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean
  /**
   * 是否圆角按钮
   * @default false
   */
  round?: boolean
  /**
   * 是否朴素按钮
   * @default false
   */
  plain?: boolean
}

export interface ButtonEmits {
  (e: 'click', event: MouseEvent): void
}
