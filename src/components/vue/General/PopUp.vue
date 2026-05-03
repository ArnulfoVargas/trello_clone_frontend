vue

<!-- components/vue/General/Popup.vue -->
<script setup>
import { ref } from 'vue'

const props = defineProps({
    title: String,
    confirmText: { type: String, default: 'Confirm' },
    cancelText: { type: String, default: 'Cancel' },
    confirmDisabled: { type: Boolean, default: false }
})

const emit = defineEmits(['confirm', 'cancel'])

const isOpen = ref(false)

const open = () => isOpen.value = true
const close = () => {
    isOpen.value = false
    emit('cancel')
}
const confirm = () => {
    emit('confirm')
}

defineExpose({ open, close })
</script>

<template>
    <Teleport to="body">
        <div v-if="isOpen" 
             class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
             @click.self="close">
            <div class="bg-white rounded-2xl shadow-2xl p-6 w-96">
                <h2 v-if="title" class="text-xl font-bold mb-4">{{ title }}</h2>
                
                <slot></slot>

                <div class="flex justify-end gap-3 mt-6">
                    <button @click="close"
                        class="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
                        {{ cancelText }}
                    </button>
                    <button @click="confirm" :disabled="confirmDisabled"
                        class="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600">
                        {{ confirmText }}
                    </button>
                </div>
            </div>
        </div>
    </Teleport>
</template>