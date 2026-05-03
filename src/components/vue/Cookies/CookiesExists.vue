<script setup>
import { onMounted } from 'vue'

onMounted(async () => {
    const res = await fetch('/api/verify') // endpoint de Astro que verifica el token
    if (res.ok) {
        window.location.href = '/boards'
    }
})
</script>
<template></template>