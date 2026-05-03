<script setup>
import { onMounted, ref } from 'vue';
import BoardCard from './BoardCard.vue';
import PopUp from '../General/PopUp.vue';
import InputField from '../auth/InputField.vue';

let boards = ref([])

onMounted(async() => {
    const res = await fetch("/api/boards/")
    const data = await res.json()

    if (res.ok) {
        boards.value = data.body;
        console.log(boards.value)
    }
})

let popUp = ref(null);
let boardName = ref("")
let boardNameErrorMsg = ref("")
let boardId = ref("")
let confirmDisabled = ref(false)

const handleConfirm = async()=> {
    confirmDisabled.value = true;
    const boardname = boardName.value.trim();

    if (!boardname) {
        boardNameErrorMsg.value = "Min. 3 characters"
        confirmDisabled.value = false;
        return;
    }

    const res = await fetch("/api/boards/update", {
        method: "PUT",
        body: JSON.stringify({
            "id" : boardId.value,
            "name" : boardname
        })
    });

    if (res.ok) {
        const board = boards.value.find(x => x.ID === boardId.value)
        if (board) {
            board.Name = boardname
        }
        board.Name = boardname;
    }

    confirmDisabled.value = false;
    popUp.value.close()
}

const edit = (id) => {
    boardId.value = id;
    popUp.value.open()
}

const del = async(id) => {
    boardId.value = id;

    const res = await fetch(`/api/boards/delete/${id}`, { method: 'DELETE' })
    if (res.ok) {
        boards.value = boards.value.filter(x => x.ID !== id)
    }
}
</script>

<template>
    <h2 v-if="boards.length == 0" class="text-xl opacity-50">
        No boards created
    </h2>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 row-end-auto gap-5">
        <BoardCard v-for="value in boards" :board-name="value.Name" :board-id="value.ID" @edit="edit($event)" @delete="del($event)"/> 
    </div>

    <PopUp ref="popUp" title="Update board name" confirm-text="Create" @confirm="handleConfirm" :confirm-disabled="confirmDisabled">
        <InputField 
            placeholder="Board name" 
            v-model="boardName" 
            :errorMsg="boardNameErrorMsg"></InputField>
    </PopUp>
</template>