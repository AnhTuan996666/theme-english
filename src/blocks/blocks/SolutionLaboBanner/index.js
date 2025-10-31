import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-labo-banner", {
  title: "Solution Labo Banner",
  description: "Block Solution Labo Banner",
  category: "vietis-block",
  icon: "cover-image",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    config: {
      type: "object",
      default: {},
    },
  },
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
});
