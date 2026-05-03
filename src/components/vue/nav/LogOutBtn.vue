<script setup>
const logOut = async() => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.href = '/auth/login'
}
</script> 
<template>
    <button 
        @click="logOut"
        class="w-full md:px-14 py-2 rounded-xl shadow-2xl font-medium text-md lg:text-xl hover:bg-red-500 hover:text-white border-2 border-red-500"
        >
        Log Out
    </button>
</template>