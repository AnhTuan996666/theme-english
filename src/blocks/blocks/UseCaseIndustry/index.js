import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/use-case-industry", {
  title: "Use Case By Industry",
  description: "Block Use Case Industry with tabs",
  category: "vietis-block",
  icon: "building",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    industries: {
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