<script setup>
import { ref } from 'vue';
import Button from '../General/Button.vue';
import LockIcon from '../icons/LockIcon.vue';
import MailIcon from '../icons/MailIcon.vue';
import PersonIcon from '../icons/PersonIcon.vue';
import InputField from './InputField.vue';
import { useValidation } from '../../../composables/useValidation';

let userName = ref("");
let userNameErr = ref("")
let password = ref("");
let passwordErr = ref("")
let email = ref("");
let emailErr = ref("");
let disabled = ref(false)
let globalError = ref("");
let hasGlobalError = ref(false)

let {
    validateUsername,
    validateEmail,
    validatePassword
} = useValidation();

const handleClick = async() => {
    globalError.value = "";
    hasGlobalError.value = false;
    disabled.value = true;
    passwordErr.value = validatePassword(password.value);
    emailErr.value = validateEmail(email.value);
    passwordErr.value = validateUsername(userName.value);

    var hasError = passwordErr.value !== null 
                    || emailErr.value !== null
                    || passwordErr.value !== null;

    if (hasError) {
        disabled.value = false;
        return
    }

    let res = await fetch("/api/auth/register", {
        method: 'POST',
        body: JSON.stringify({
            username : userName.value,
            email: email.value,
            password: password.value
        })
    });
    
    if (res.ok)
    {
        let data = await res.json();

        if (data.error) {
            hasGlobalError.value = true;
            globalError.value = data.error;
        } else {
            window.location.href = '/boards'
        }
    }

    disabled.value = false;
}
</script>

<template>
    <div class="flex items-center flex-col pt-3 gap-3">
        <div class="px-4.5 flex items-center gap-2 w-3/4 mx-auto" v-if="hasGlobalError">
            <p class="text-red-400"><span class="font-bold">Error: </span>{{ globalError }}</p>
        </div>

        <InputField placeholder="Username" v-model="userName" :errorMsg="userNameErr">
            <template #icon>
                 <PersonIcon class="text-gray-800"/>
            </template>
        </InputField>

        <InputField placeholder="Mail" v-model="email" :errorMsg="emailErr">
            <template #icon>
                 <MailIcon class="text-gray-800"/>
            </template>
        </InputField>
    
        <InputField placeholder="Password" v-model="password" :errorMsg="passwordErr" is-password>
            <template #icon>
                 <LockIcon class="text-gray-800"/>
            </template>
        </InputField>

        <Button :is-disabled="disabled" @click="handleClick">
            <p class="text-white">Register</p>
        </Button>
    </div>
</template>