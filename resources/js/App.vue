<template>
    <MainLayout />
</template>

<script setup>
import MainLayout from "./layouts/Main.vue";
import { useSeo } from "./composables/useSeo.js";

useSeo();
</script>