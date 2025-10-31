import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-use-case", {
  title: "Solution Use Case",
  description: "Block Solution Use Case",
  category: "vietis-block",
  icon: "slides",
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
    }
  },
  edit: Edit
}); 