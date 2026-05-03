<script setup>
import { onMounted } from 'vue'

onMounted(async () => {
    const res = await fetch('/api/verify')
    if (!res.ok) {
        window.location.href = '/auth/login'
    }
})
</script>
<template></template>