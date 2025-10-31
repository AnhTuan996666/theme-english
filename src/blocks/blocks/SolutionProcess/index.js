import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-process", {
  title: "Solution Process",
  description: "Block Solution Process",
  category: "vietis-block",
  icon: "chart-line", // TODO: update
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    items: {
      type: "array",
      default: [],
    },
    config: {
      type: "object",
      default: {},
    },
  },
  edit: Edit,
}); 