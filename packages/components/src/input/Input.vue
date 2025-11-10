<template>
    <input :placeholder="props.placeholder" @change="handleChange" :class="inputClass"></input>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { InputEmits, type InputProps } from './types'

defineOptions({
    name: 'ZxInput'
})

const props = withDefaults(defineProps<InputProps>(), {
    content: '',
    placeholder: ""
})


const emits = defineEmits<InputEmits>();


const handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    emits('update:content', target.value);
}

const inputClass = computed(() => [
    'zx-input',
])

</script>

<style scoped lang="scss">
@import '../styles/variables.scss';

.zx-input {
    padding: 6px 12px;
    border: 1px solid $color-border;
    border-radius: 4px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.3s;

    &:focus {
        border-color: $color-primary;
    }
}
</style>