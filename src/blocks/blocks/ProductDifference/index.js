import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/product-difference", {
  title: "Product Difference",
  description: "Block Product Difference",
  category: "vietis-block",
  icon: "testimonial",
  attributes: {
    data: {
      type: "object",
      default: {
        title: "",
      },
    },
    items: {
      type: "object",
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