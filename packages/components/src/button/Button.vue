<template>
    <button :class="buttonClass" :type="nativeType" :disabled="disabled" @click="handleClick">
        <slot></slot>
    </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps, ButtonEmits } from './types'

defineOptions({
    name: 'ZxButton'
})

const props = withDefaults(defineProps<ButtonProps>(), {
    type: 'default',
    size: 'medium',
    nativeType: 'button',
    disabled: false,
    round: false,
    plain: false
})

const emit = defineEmits<ButtonEmits>()

const buttonClass = computed(() => [
    'zx-button',
    `zx-button--${props.type}`,
    `zx-button--${props.size}`,
    {
        'is-disabled': props.disabled,
        'is-round': props.round,
        'is-plain': props.plain
    }
])



// ripple effect
const createRipple = (event: MouseEvent) => {
    const button = event.currentTarget as HTMLElement;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];

    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

const handleClick = (event: MouseEvent) => {
    if (props.disabled) return
    createRipple(event);
    emit('click', event)
}





</script>

<style scoped lang="scss">
@use 'sass:color';

@import '../styles/variables.scss';
@import '../styles/mixins.scss';

// ripple
:deep(.ripple) {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 600ms linear;
    background-color: rgba(0, 0, 0, 0.3);

}


.zx-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    height: 32px;
    white-space: nowrap;
    cursor: pointer;
    text-align: center;
    box-sizing: border-box;
    outline: none;
    font-weight: 500;
    @include user-select;
    vertical-align: middle;
    padding: 8px 15px;
    font-size: 14px;
    border-radius: 4px;
    border: 1px solid $color-border;
    background-color: $color-white;
    color: $color-default;
    @include transition;
    position: relative;
    overflow: hidden;



    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    &:hover,
    &:focus {
        color: $color-primary;
        border-color: $color-primary-lighter;
        background-color: $color-primary-light;
    }

    &:active {
        color: $color-primary-dark;
        border-color: $color-primary-dark;
        outline: none;
    }

    // Type variants
    &--primary {
        color: $color-white;
        background-color: $color-primary;
        border-color: $color-primary;

        &:hover,
        &:focus {
            background-color: #66b1ff;
            border-color: #66b1ff;
            color: $color-white;
        }

        &:active {
            background-color: $color-primary-dark;
            border-color: $color-primary-dark;
            color: $color-white;
        }
    }

    &--success {
        color: $color-white;
        background-color: $color-success;
        border-color: $color-success;

        &:hover,
        &:focus {
            background-color: #85ce61;
            border-color: #85ce61;
            color: $color-white;
        }

        &:active {
            background-color: $color-success-dark;
            border-color: $color-success-dark;
            color: $color-white;
        }
    }

    &--warning {
        color: $color-white;
        background-color: $color-warning;
        border-color: $color-warning;

        &:hover,
        &:focus {
            background-color: #ebb563;
            border-color: #ebb563;
            color: $color-white;
        }

        &:active {
            background-color: $color-warning-dark;
            border-color: $color-warning-dark;
            color: $color-white;
        }
    }

    &--danger {
        color: $color-white;
        background-color: $color-danger;
        border-color: $color-danger;

        &:hover,
        &:focus {
            background-color: #f78989;
            border-color: #f78989;
            color: $color-white;
        }

        &:active {
            background-color: $color-danger-dark;
            border-color: $color-danger-dark;
            color: $color-white;
        }
    }

    &--link {
        color: $color-primary;
        background-color: transparent;
        border-color: transparent;
        
        height: auto;


        &:active,
        &:hover {
            color: color.adjust($color-primary, $lightness: -0.1%);
            background-color: transparent;
            border-color: transparent;
        }
    }


    // Size variants
    &--large {
        height: 40px;
        padding: 12px 19px;
        font-size: 16px;
        border-radius: 4px;
    }

    &--small {
        height: 24px;
        padding: 5px 11px;
        font-size: 12px;
        border-radius: 3px;
    }

    // Plain style
    &.is-plain {
        background-color: $color-white;

        &.zx-button--primary {
            color: $color-primary;
            background-color: $color-primary-light;
            border-color: $color-primary-lighter;

            &:hover,
            &:focus {
                background-color: $color-primary;
                border-color: $color-primary;
                color: $color-white;
            }
        }

        &.zx-button--success {
            color: $color-success;
            background-color: $color-success-light;
            border-color: $color-success-lighter;

            &:hover,
            &:focus {
                background-color: $color-success;
                border-color: $color-success;
                color: $color-white;
            }
        }

        &.zx-button--warning {
            color: $color-warning;
            background-color: $color-warning-light;
            border-color: $color-warning-lighter;

            &:hover,
            &:focus {
                background-color: $color-warning;
                border-color: $color-warning;
                color: $color-white;
            }
        }

        &.zx-button--danger {
            color: $color-danger;
            background-color: $color-danger-light;
            border-color: $color-danger-lighter;

            &:hover,
            &:focus {
                background-color: $color-danger;
                border-color: $color-danger;
                color: $color-white;
            }
        }
    }

    // Round style
    &.is-round {
        border-radius: 20px;
        padding: 8px 15px;
    }

    // Disabled state
    &.is-disabled {
        @include disabled;

        &:hover,
        &:focus {
            @include disabled;
        }
    }
}
</style>
