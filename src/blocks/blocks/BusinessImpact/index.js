import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/business-impact", {
  title: "BusinessImpact",
  description: "Block BusinessImpact",
  category: "vietis-block",
  icon: "dashicons dashicons-businessman",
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
