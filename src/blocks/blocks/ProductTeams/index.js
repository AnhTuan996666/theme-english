import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/product-teams", {
  title: "Product Teams",
  description: "Block Product Teams",
  category: "vietis-block",
  icon: "table-col-before",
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