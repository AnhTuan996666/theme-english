import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/result", {
  title: "Result",
  description: "Block Result",
  category: "vietis-block",
  icon: "chart-bar",
  attributes: {
    data: {
      type: "object",
      default: {
        title: null,
        backgroundImage: {},
      },
    },
    overviews: {
      type: "array",
      default: [],
    },
    details: {
      type: "array",
      default: [],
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
