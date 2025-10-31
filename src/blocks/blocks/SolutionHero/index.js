import { registerBlockType } from "@wordpress/blocks";
import Edit from "./edit";
import "./style.scss";

registerBlockType("create-block/solution-hero", {
  title: "Solution Hero",
  description: "Block Solution Hero",
  category: "vietis-block",
  icon: "cover-image",
  attributes: {
    data: {
      type: "object",
      default: {
        title: "",
        subtitle: "",
      },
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