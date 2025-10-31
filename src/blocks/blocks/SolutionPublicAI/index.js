import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-public-ai", {
  title: "Solution Public AI",
  description: "Block Solution Public AI",
  category: "vietis-block",
  icon: "admin-site",
  attributes: {
    data: {
      type: "object",
      default: {},
    },
    config: {
      type: "object",
      default: {},
    },
    items: {
      type: "array",
      default: [],
    },
  },
  getEditWrapperProps() {
    return { "data-align": "full" };
  },
  edit: Edit,
});
