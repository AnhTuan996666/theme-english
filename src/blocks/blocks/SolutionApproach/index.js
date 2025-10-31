import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-approach", {
  title: "Solution Approach",
  description: "Block Solution Approach",
  category: "vietis-block",
  icon: "list-view",
  attributes: {
    data: {
      type: "object",
      default: {
        title: "",
        subtitle: "",
      },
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
