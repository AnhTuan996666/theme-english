import { registerBlockType } from "@wordpress/blocks";
import { InnerBlocks } from "@wordpress/block-editor";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/information", {
  title: "Information",
  description: "Block information",
  category: "vietis-block",
  icon: "dashicons dashicons-buddicons-buddypress-logo",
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
  save: () => <InnerBlocks.Content />,
});
