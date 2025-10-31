import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-widget/widget-post-feature", {
  title: "Widget Post Feature",
  description: "Widget Post Feature",
  category: "vietis-widget",
  icon: "admin-post",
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
