import alpha from "./alpha";
import beta from "./beta";
import wheel from "./wheel";

export const LayerData = {
  alpha,
  beta,
  wheel,
};

export const LayerLayout = [
  ["alpha","wheel",],
  ["beta",],
];

export const SidebarLayers = [

];

export const LayerConnections = [
  ["alpha", "beta",{stroke:"#ffffff","stroke-width":"8px"}],
]
