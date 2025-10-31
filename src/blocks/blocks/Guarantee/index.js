import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/guarantee", {
  title: "Guarantee",
  description: "Guarantee",
  category: "vietis-block",
  icon: "awards",

  attributes: {
    config: {
      type: "object",
      default: {},
    },
    data: {
      type: "object",
      default: {},
    },
  },
  example: {},
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit
});
