import { DC, LAYER_TYPE } from "@framework/utils/constants";
import { GAME_EVENT } from "@framework/core/event-hub";
import { Layer } from "@framework/core/layer";
import { usePlayerStore } from "@framework/core/stores/player";
import { Resources } from "@framework/resources";
import { ExponentialRequirement } from "@framework/core/requirement";

import milestones from "./milestones";

export default {
  id: "beta",
  name: "β",
  requirement: (layer, id) => layer === "alpha" && id === 14,
  checkEvent: GAME_EVENT.UPGRADE_BOUGHT,
  color: "#f5a937",
  getPlayerData() {
    return {b11:DC.D0};
  },
  resource: () => Resources.get("beta"),
  effects: {
    b11: {
      effect: () => usePlayerStore().player.layers.beta.b11.factorial(),
    }
  },
  customFunctions: {
    buy() {
      debugger;
      const p=usePlayerStore().player.layers[this.id];
      if(p.b11.lte(Resources.get("beta").value))
      Resources.get("beta").add(p.b11.neg()),p.b11=p.b11.add(1);
    }
  },
  prestige: {
    baseResource: () => Resources.get("alpha"),
    startingResource: DC.D0,
    type: LAYER_TYPE.STATIC,
    requirement: new ExponentialRequirement({
      baseReq: DC.E1,
      base: DC.D3,
      exponent: DC.D2
    }),
    resetFn() {
      Resources.get("default").reset();
      Resources.get("alpha").reset();
      Resources.get("words").reset();
      Layer.alpha.resetUpgrades();
    }
  },
  tabs: [
    {
      name: "Beta",
      is: "BetaTab"
    }
  ],
  milestones
};