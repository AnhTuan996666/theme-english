import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-private-ai", {
  title: "Solution Private AI",
  description: "Block Solution Private AI",
  category: "vietis-block",
  icon: "lock",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    config: {
      type: "object",
      default: {},
    },
    items: {
      type: "array",
      default: [],
    },
  },
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
}); 