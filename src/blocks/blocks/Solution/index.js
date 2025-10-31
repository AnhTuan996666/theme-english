import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution", {
  title: "Solution",
  description: "Block Solution",
  category: "vietis-block",
  icon: "lightbulb",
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
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
});
