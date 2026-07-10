import { DC, LAYER_TYPE } from "@framework/utils/constants";
import { GAME_EVENT } from "@framework/core/event-hub";
import { usePlayerStore } from "@framework/core/stores/player";
import { Layer } from "@framework/core/layer";
import { PowerRequirement } from "@framework/core/requirement";
import { Resources } from "@framework/resources";

//import upgrades from "./upgrades";
//import info from "./info";

// Simple Guide:
// "DC" means "Decimal Constant", which caches most common decimals (See constants.js)

export default {
  id: "wheel", //必填，不能为all
  name: "", // 默认
  requirement: () => true, 
  checkEvent: GAME_EVENT.AFTER_LOADING, 
  color: "#ffffff", // 默认
  color2: "#00000000",//无效
  getPlayerData() {
    //将继承在usePlayerStore().player.layers[this.id]上
    return {
      point:DC.D0
    };
  },
  effects: {
    "":()=>1,
  },
  resource: () => Resources.get("wheel"),//
  customResources: {
    //___: () => Resources.get("___"),
  },
  customFunctions: {
    func(){
      try{
        console.log(prompt());
      }
      catch{
        //我处理什么（
      }
    },
    buy(){
      
    }
  },
  // Prestige data
  prestige: {
    baseResource: () => Resources.get("default"),
    type: LAYER_TYPE.STATIC,
    requirement:{
      requirementAt(pending){//下一个在……，会影响是否能prestige

        return Resources.get("default").value.pow(Layer.alpha.upgrades[23].isBought?0.9:1).mul(pending.add(1)).add(0.00001)

        //若baseResource().lt(requirementAt(DC.D0)),则不能prestige
      },bulkAt(baseResource){//获取
        return Layer.alpha.upgrades[23].isBought?baseResource.pow(0.1):DC.D0;

      },mulBulk(x){//神秘
        return DC.D0

      },mulReq(x){
        return DC.D0

      }
    },
    
    /* new PowerRequirement({
      baseReq: DC.D5,
      power: DC.D2,
    }),*/

    resetFn() {
      Resources.get("default").value = DC.D0;
    }
  },
  tabs: [
    {
      name: "_",
      is: "wsmyaokfzdongvue"
    },
  ],
//  upgrades,
//  info
};