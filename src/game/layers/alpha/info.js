import { Layer } from "@framework/core/layer";

export default {
  first: {
    title: "TMT Rewritten",
    text: "欢迎来到模组树重制版！但是我不知道这是怎么运行的……，算了，想到什么就写什么吧"
  },
  newLetter: {//这对吗？
    title: "修改了一下这树的/src/framework/core/stores/storage.js",
    text: "这树有意思的，我再给你几个a升级",
    isUnlocked: () => Layer.beta.milestones[0].isReached
  }
};