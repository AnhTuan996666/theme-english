import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-different", {
  title: "Solution Different",
  description: "Block Solution Different",
  category: "vietis-block",
  icon: "excerpt-view",
  attributes: {
    data: {
      type: "object",
      default: {
        title: "",
        subtitle: "",
        table_note: "",
      },
    },
    items: {
      type: "object",
      default: [],
    },
    config: {
      type: "object",
    },
  },
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
}); 