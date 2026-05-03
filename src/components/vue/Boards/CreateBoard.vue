<script setup>
import { ref } from 'vue';
import PopUp from '../General/PopUp.vue';
import InputField from '../auth/InputField.vue';

let popUp = ref(null);
let boardName = ref("")
let boardNameErrorMsg = ref("")
let confirmDisabled = ref(false)

const handleConfirm = async()=> {
    confirmDisabled.value = true;
    const boardname = boardName.value.trim();

    if (!boardname) {
        boardNameErrorMsg.value = "Min. 3 characters"
        confirmDisabled.value = false;
        return;
    }

    const res = await fetch("/api/boards/create", {
        method: "POST",
        body: JSON.stringify({
            "name" : boardname
        })
    });

    if (res.ok) {
        const data = await res.json();
        console.log(data);
    }

    confirmDisabled.value = false;
    // TODO Windows move to board
    popUp.value.close();
}
</script>
<template>
    <button
        @click="popUp.open()"
        class="w-14 h-14 text-3xl shadow-lg rounded-full hover:bg-gray-700 text-gray-700 border-2 border-gray-700 hover:text-white grid place-content-center">
        &#10010;
    </button>

    <PopUp ref="popUp" title="Enter board name" confirm-text="Create" @confirm="handleConfirm" :confirm-disabled="confirmDisabled">
        <InputField 
            placeholder="Board name" 
            v-model="boardName" 
            :errorMsg="boardNameErrorMsg"></InputField>
    </PopUp>
</template>