<script setup>
import { user } from '@stores/auth'
import { onMounted } from 'vue'

onMounted(async () => {
    if (user.get() !== null) return;

    const res = await fetch('/api/user')
    if (res.ok) {
        const data = await res.json()
        user.set({
            email: data.email,
            name: data.name
        })
    }
})
</script>

<template></template>