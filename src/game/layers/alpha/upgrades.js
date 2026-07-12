import { format, formatX, formatPow } from "@framework/utils/format";
import { DC } from "@framework/utils/constants";
import { Layer } from "@framework/core/layer";
import { Resources } from "@framework/resources";

// Upgrade id means its position
export default {
  11: {
    id: 11,
    title: "安装node并运行",
    // Description can be a function or a string
    // If there are some number, use function with format is better
    description: () => `这个游戏运行起来了，加${format(1)}点数每秒`,
    // Effect can be a function or a string
    effect: DC.D1,
    cost: DC.D1
  },
  12: {
    id: 12,
    title: "随便翻原代码看看",
    description: "发现这个树有很多文件，没有README.md，以及这个升级能翻倍点数获取",
    // Layer[id] get a LayerState instance
    effect: DC.D2,
    // FormatEffect can show the effect with formatting
    formatEffect: formatX,
    cost: DC.D2,
    isUnlocked: () => Layer.alpha.upgrades[11].isBought
  },
  13: {//Your browser is not supported.Please update to a newer browser.//我update你冯
    id: 13,//666//什么叫一步一改//什么//我这
    title: "看了一下游戏画面",//这byd加载//确实慢
    description: "发现“你有0.00 α点数s”，我看看这点数行不行，基于α点数加成点数",
    effect: () => Resources.get("alpha").value.pow(0.5).add(1),
    formatEffect: formatX,
    cost: DC.D5,//https://fictional-space-enigma-wvp5p9rxvp73vvgr-3000.app.github.dev/
    isUnlocked: () => Layer.alpha.upgrades[12].isBought
  },
  14: {
    id: 14,//炸
    title: "玩玩看看",
    description: "这个升级基于α加成α获取，然后就发现这树的自动保存有问题",
    effect: () => Resources.get("alpha").value.add(4).log(4).pow(Layer.alpha.upgrades[21].isBought?Layer.alpha.upgrades[21].effectValue:1),
    formatEffect: formatX,
    cost: DC.E1,
    isUnlocked: () => Layer.alpha.upgrades[13].isBought,
    tooltip: "我在下一个层展示一些东西"
  },
  21: {//对
    id: 21,//等一下，这树的自动保存有问题
    title: "我问了群友一个问题",
    description: "群友很强，所以我让这个升级加成u14",
    effect: () => Resources.get("beta").value.add(2).log2().cbrt(),
    formatEffect: formatPow,
    cost: DC.D20,
    isUnlocked: () => Layer.alpha.upgrades[14].isBought && Layer.beta.milestones[0].isReached
  },
  22: {
    id: 22,
    title: "不说了，我去学习一下Vue3",
    description: "你解锁 'Spell Word' 按钮",
    cost: DC.D40,
    isUnlocked: () => Layer.alpha.upgrades[21].isBought
  },
  23: {//你看懂那些代码了吗？
    id: 23,
    title: "你还在这？",
    description: "给你削一下旁边那个空的层吧？",
    cost: DC.E3,
    isUnlocked: () => Layer.alpha.upgrades[22].isBought
  },
  24: {
    id: 24,
    title: "笑死，根本学不会Vue3",
    description: "我该怎么办？",
    cost: DC.E5,
    isUnlocked: () => Layer.alpha.upgrades[23].isBought
  },
}

// Note: we use Effect instance to apply effect,
// so there is no need to write like this:
// if (Layer.alpha.upgrades[x].isBought) effect = effect.times(Layer.alpha.upgrades[x].effectValue);
// We uses this:
// effect = effect.timesEffectOf(Layer.alpha.upgrades[x].isBought);
// When we use more effects, we can write 
// effect = effect.timesEffectsOf(
//    Layer.alpha.upgrades[x].isBought,
//    Layer.alpha.upgrades[y].isBought,
// );
// Sometimes we use Layer.alpha.upgrades[x].effectOrDefault(DC.D0)
// to get effect if it can be applied and get default value if not
// More in AntimatterDimensionsSourceCode