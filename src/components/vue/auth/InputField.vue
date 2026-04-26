<script setup>
import { defineProps, ref } from 'vue';
import EyeIcon from '../icons/EyeIcon.vue';
import EyeSlashIcon from '../icons/EyeSlashIcon.vue';

defineProps({
    alt : String,
    placeholder : String,
    isPassword: Boolean
})

let seePassword = ref(false)
</script>

<template>
    <div class="flex justify-center items-center gap-2 mb-3 w-full">
        <slot name="icon" class="w-4 h-4"></slot>
        
        <input
            v-if="!isPassword"
            :placeholder="$props.placeholder"
            :alt="$props.alt"
            type="text" 
            class="shadow focus:shadow-gray-500 rounded w-3/4 h-10 shadow-gray-300 focus:outline-0 px-2">

        <div v-if="isPassword" class="flex w-3/4 gap-2">
            <input
                :placeholder="$props.placeholder"
                :alt="$props.alt"
                :type="seePassword ? 'text' : 'password'" 
                class="shadow focus:shadow-gray-500 w-full rounded h-10 shadow-gray-300 focus:outline-0 px-2">

            <button @click="() => seePassword = !seePassword" class="flex justify-center items-center w-10 h-10 shadow rounded">
                <EyeIcon v-if="!seePassword"></EyeIcon>
                <EyeSlashIcon v-if="seePassword"></EyeSlashIcon>
            </button>
        </div>
    </div>
</template>