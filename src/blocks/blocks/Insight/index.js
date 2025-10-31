import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/insight", {
  title: "Insight",
  description: "Block Insight",
  category: "vietis-block",
  icon: "admin-site-alt3",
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