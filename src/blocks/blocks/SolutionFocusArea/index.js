import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-focus-area", {
  title: "Solution Focus Area",
  description: "Block Solution Focus Area",
  category: "vietis-block",
  icon: "list-view",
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