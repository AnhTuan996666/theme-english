import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/contact", {
  title: "Contact",
  description: "Block Contact",
  category: "vietis-block",
  icon: "email",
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
