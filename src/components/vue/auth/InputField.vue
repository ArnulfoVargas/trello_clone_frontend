<script setup>
import { computed, defineProps, ref } from 'vue';
import EyeIcon from '../icons/EyeIcon.vue';
import EyeSlashIcon from '../icons/EyeSlashIcon.vue';

const props = defineProps({
    alt : String,
    placeholder : String,
    isPassword: Boolean,
    modelValue: String,
    errorMsg: String | undefined | null
});

const emit = defineEmits(['update:modelValue'])

let seePassword = ref(false)
let hasError = computed(() => {
    if (props.errorMsg == null) return false;
    if (props.errorMsg == undefined) return false
    if (props.errorMsg.length == 0) return false

    return true
})
</script>

<template>
    <div class="mb-2 flex flex-col w-full">
        <div class="flex justify-center items-center gap-2 w-full">
            <slot name="icon" class="w-4 h-4"></slot>
            
            <input
                v-if="!isPassword"
                :placeholder="$props.placeholder"
                :alt="$props.alt"
                type="text"
                :value="modelValue"
                @input="$emit('update:modelValue', $event.target.value)"
                class="shadow focus:shadow-gray-500 rounded w-3/4 h-10 shadow-gray-300 focus:outline-0 px-2">

            <div v-if="isPassword" class="flex w-3/4 gap-2">
                <input
                    :placeholder="$props.placeholder"
                    :alt="$props.alt"
                    :type="seePassword ? 'text' : 'password'"
                    :value="modelValue"
                    @input="$emit('update:modelValue', $event.target.value)"
                    class="shadow focus:shadow-gray-500 w-full rounded h-10 shadow-gray-300 focus:outline-0 px-2">

                <button @click="() => seePassword = !seePassword" class="flex justify-center items-center w-10 h-10 shadow rounded">
                    <EyeIcon v-if="!seePassword"></EyeIcon>
                    <EyeSlashIcon v-if="seePassword"></EyeSlashIcon>
                </button>
            </div>
        </div>

        <div class="pt-2 px-4.5 flex items-center gap-2 w-3/4 mx-auto" v-if="hasError">
            <small class="text-red-400"><span class="font-bold">Error: </span>{{ errorMsg }}</small>
        </div>
    </div>
</template>