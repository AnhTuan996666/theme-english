import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/product-introduce", {
  title: "Product Introduce",
  description: "Block Product Introduce",
  category: "vietis-block",
  icon: "index-card",
  attributes: {
    config: {
      type: "object",
      default: {},
    },
    slider: {
      type: "object",
      default: {},
    },
    data: {
      type: "object",
      default: {},
    },
    items: {
      type: "array",
      default: [],
    },
  },
  example: {},
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
});
