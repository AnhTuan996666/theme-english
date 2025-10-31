import { registerBlockType } from "@wordpress/blocks";
import { InnerBlocks } from "@wordpress/block-editor";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/visual-showcaset", {
  title: "VisualShowcaset",
  description: "Block Visual Showcaset",
  category: "vietis-block",
  icon: "dashicons dashicons-slides",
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
