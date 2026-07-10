<script setup>
import {
  MainDisplay,
  ResetButton,
  MilestoneContainer
} from "@framework/components/built-in";
import { format, formatX, pluralize } from "@framework/utils/format";
import { usePlayerStore } from "@framework/core/stores/player";



const p = usePlayerStore().player.layers.beta;

//const words = toRef(layer.customResources, "words");
function buyb11() {
  layer.functions.buy();
  console.log(layer.customResources)
}
const style={"background-color":p.b11.lte(layer.resource.value)?"#00ddff":"#BF8F8F"}
const { layer } = defineProps(["layer"]);
</script>

<template>
  <div>
    <MainDisplay :layer />
    <ResetButton :layer />
    <MilestoneContainer :layer />
    </div>
    <div class="upgrade-row">
      <button
        class="main-btn main-btn--big"
        @click="buyb11"
        :style="style"
      ><!--我好像写错了，有没有人教我Vue3？-->
        这是个可购买<br>
        花费：{{format(p.b11)}}β 点数<br>
        效果：{{formatX(p.b11.factorial())}} 点数获取
      </button>
    </div>
</template>