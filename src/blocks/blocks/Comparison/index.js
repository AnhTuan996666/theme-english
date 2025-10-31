import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/comparison", {
  title: "Comparison",
  description: "Block Comparison",
  category: "vietis-block",
  icon: "table-row-after",
  attributes: {
    data: {
      type: "object",
      default: {
        title: "",
      },
    },
    items: {
      type: "array",
      default: [],
    },
    config: {
      type: "object",
    },
  },
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
}); 