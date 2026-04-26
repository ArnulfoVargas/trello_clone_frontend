<script setup>
import Button from '../General/Button.vue';
import LockIcon from '../icons/LockIcon.vue';
import MailIcon from '../icons/MailIcon.vue';
import PersonIcon from '../icons/PersonIcon.vue';
import InputField from './InputField.vue';
</script>

<template>
    <div class="flex items-center flex-col pt-3 gap-3">
        <InputField placeholder="Username">
            <template #icon>
                 <PersonIcon class="text-gray-800"/>
            </template>
        </InputField>

        <InputField placeholder="Mail">
            <template #icon>
                 <MailIcon class="text-gray-800"/>
            </template>
        </InputField>
    
        <InputField placeholder="Password" is-password>
            <template #icon>
                 <LockIcon class="text-gray-800"/>
            </template>
        </InputField>

        <Button>
            <p class="text-white">Register</p>
        </Button>
    </div>
</template>