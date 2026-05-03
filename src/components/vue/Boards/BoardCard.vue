<script setup>
import { ref } from 'vue'
import ContextMenu from '../General/ContextMenu.vue'

const props = defineProps({
    boardName: { type: String, required: true },
    boardId: { type: String, required: true }
})

const emit = defineEmits(['edit', 'delete'])

const contextMenu = ref(null)

const menuOptions = [
    { label: 'Editar', action: () => emit('edit', props.boardId) },
    { label: 'Eliminar', action: () => emit('delete', props.boardId), danger: true },
]

const openMenu = (event) => {
    event.preventDefault()
    if (contextMenu.value) {
        contextMenu.value.open(event)
    }
}
</script>

<template>
    <div class="overflow-hidden rounded-xl h-44">
        <a class="wrapper cursor-pointer hover:opacity-75 " 
           @contextmenu.prevent="openMenu">
            <div class="bg"></div>
            <div class="bg bg2"></div>
            <div class="bg bg3"></div>
            <div class="content grid place-content-center h-full">
                <div class="w-40 h-20 bg-white rounded place-content-center">
                    <p class="text-center">{{ boardName.substring(0, 20) }}</p>
                </div>
            </div>
        </a>
        <ContextMenu ref="contextMenu" :options="menuOptions" />
    </div>
</template>

<style>
.wrapper {
    position: relative;
    overflow: hidden;
    width: 100%;
    height: 100%;
}
.bg {
    animation: slide 3s ease-in-out infinite alternate;
    background-image: linear-gradient(-60deg, #6c3 50%, #09f 50%);
    bottom: 0;
    left: -50%;
    opacity: .5;
    position: absolute;
    right: -50%;
    top: 0;
    z-index: 0;
}
.bg2 {
    animation-direction: alternate-reverse;
    animation-duration: 4s;
}
.bg3 {
    animation-duration: 5s;
}
.content {
    position: relative;
    z-index: 1;
}
@keyframes slide {
    0% { transform: translateX(-25%); }
    100% { transform: translateX(25%); }
}
</style>