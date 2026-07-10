<script setup>
import {
  MainDisplay,
  ResetButton,
  UpgradeGrid,
  InfoBox
} from "@framework/components/built-in";

defineProps(["layer"]);
</script>

<template>
  <div>
    <MainDisplay :layer />
    <ResetButton :layer />
  </div>
</template>