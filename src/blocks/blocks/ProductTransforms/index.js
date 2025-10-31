import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/product-transforms", {
  title: "Product Transforms",
  description: "Block Product Transforms",
  category: "vietis-block",
  icon: "store",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    powers: {
      type: "array",
      default: [],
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