<template>
    <div class="input-otp-container" ref="inputContent">
        <input v-for="(value, index) in inputs" :key="index" type="text" maxlength="1" class="otp-input"
            v-model="inputs[index]" @input="handleInput(index)" @keydown.backspace="handleBackspace(index, $event)" />
    </div>
</template>

<script setup lang="ts">
import type { InputOTPProps, InputOTPEmits } from './types'
import { ref, watch } from 'vue';

defineOptions({
    name: 'ZxInputOTP'
})

let inputContent = ref<HTMLElement|null>(null);

const props = withDefaults(defineProps<InputOTPProps>(), {
    length: 6,
    modelValue: '',
    validate: 'numeric'
})
const emits = defineEmits<InputOTPEmits>();
const inputs = ref<string[]>(Array(props.length).fill(''));

// bug: 在有值的输入框输入内容无法替换
const handleInput = (index: number) => {
    console.log(inputs.value[index]);
    
    if (props.validate === 'numeric' && inputs.value[index] && !/^\d$/.test(inputs.value[index])) {
        inputs.value[index] = '';
        return;
    }
    if (inputs.value[index].length > 1) {
        inputs.value[index] = inputs.value[index].charAt(-1);
    }
    if (inputs.value[index] && index < props.length - 1) {
        const nextInput = (inputContent.value?.children[index + 1]) as HTMLInputElement;
        nextInput.focus();
    }
    emits('update:modelValue', inputs.value.join(''));
}

const handleBackspace = (index: number, event: KeyboardEvent) => {
    if (inputs.value[index] === '' && index > 0) {
        const prevInput = (inputContent.value?.children[index - 1]) as HTMLInputElement;
        prevInput.focus();
    }
}

</script>

<style scoped lang="scss">
@import '../styles/variables.scss';
.input-otp-container {
    display: flex;
    gap: 8px;

    .otp-input {
        width: 40px;
        height: 40px;
        text-align: center;
        font-size: 18px;
        border: 1px solid $color-border;
        border-radius: 4px;

        &:focus {
            border-color: $color-primary;
            outline: none;
        }
    }
}
</style>