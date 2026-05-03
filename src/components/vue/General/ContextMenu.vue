<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
    options: {
        type: Array, // [{ label: 'Editar', action: () => {} }]
        required: true
    }
})

const isOpen = ref(false)
const x = ref(0)
const y = ref(0)

const open = (event) => {
    event.preventDefault()
    x.value = event.clientX
    y.value = event.clientY
    isOpen.value = true
}

const close = () => isOpen.value = false

const handleOption = (action) => {
    action()
    close()
}

onMounted(() => document.addEventListener('click', close))
onUnmounted(() => document.removeEventListener('click', close))

defineExpose({ open })
</script>

<template>
    <Teleport to="body">
        <div v-if="isOpen"
             class="fixed bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 min-w-36"
             :style="{ top: y + 'px', left: x + 'px' }">
            <button
                v-for="option in options"
                :key="option.label"
                @click="handleOption(option.action)"
                class="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                :class="option.danger ? 'text-red-500' : 'text-gray-700'">
                {{ option.label }}
            </button>
        </div>
    </Teleport>
</template>