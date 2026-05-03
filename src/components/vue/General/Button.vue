<script setup>
    const props = defineProps({
        isDisabled : Boolean,
    })
</script>

<template>
    <button 
        class="bg-gray-700 w-4/5 h-10 rounded font-bold uppercase hover:bg-gray-600 disabled:bg-gray-300"" :disabled="isDisabled">
        <slot></slot>
    </button>
</template>