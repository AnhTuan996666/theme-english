import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-problem-solver", {
  title: "Solution Problem Solver",
  description: "Block Solution Problem Solver",
  category: "vietis-block",
  icon: "lightbulb",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    items: {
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