import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-widget/widget-categories", {
  title: "Widget Categories",
  description: "Widget Categories",
  category: "vietis-widget",
  icon: "list-view",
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
