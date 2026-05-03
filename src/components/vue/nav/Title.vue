<script setup>
import { user } from '@stores/auth';
import { useStore } from '@nanostores/vue';

const $user = useStore(user)

</script>

<template>
    <h2 class="text-3xl font-medium capitalize" v-if="$user">Hello, {{ $user.name }}</h2>
    <h2 v-else class="text-2xl font-medium">Hello</h2>
</template>