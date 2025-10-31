import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/kaiva-power", {
  title: "Kaiva Power",
  description: "Block Kaiva Power",
  category: "vietis-block",
  icon: "superhero",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    powers: {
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