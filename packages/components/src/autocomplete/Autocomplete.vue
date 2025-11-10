<template>
    <div class="autocomplete-container">
        <Input></Input>
        <div class="advice">
            
        </div>
    </div>
</template>

<script setup>
import Input from '../input/Input.vue';
defineOptions({
    name: 'ZxAutoComplete'
})

</script>

<style scoped lang="scss">
.autocomplete-container {
    position: relative;
    width: 250px;

    .advice {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        border: 1px solid #ccc;
        border-top: none;
        background-color: #fff;
        z-index: 10;
    }
}
</style>