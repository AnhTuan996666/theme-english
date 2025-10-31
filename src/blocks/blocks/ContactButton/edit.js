import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
  InnerBlocks,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";
import { setDefaultAttributes } from "../../helpers/functions";
import { BaseLinkControl, BaseColorControl } from "../../components/control";
import { arrayMoveImmutable } from "array-move";
import "./editor.scss";

const configDefault = {
  backgroundType: "color",
  backgroundColor:
    "linear-gradient(113.18deg, #3A5A98 54.57%, #9A3455 91.19%, #CA2033 109.78%)",
  borderRadius: { top: "27px", right: "27px", bottom: "27px", left: "27px" },
};
const sliderDefault = {};
const dataDefault = {
  title: "<strong>Conclusion</strong>",
};
const itemsDefault = [
  {
    link_button: {
      url: "/en/contact/",
      newTab: false,
    },
    txt_button: "Contact VietIS Today",
    color: "#CA2033",
  },
  {
    link_button: {
      url: "/en/ai-integration/",
      newTab: false,
    },
    txt_button: "Explore Our AI Solutions",
    color: "#CA2033",
  },
  {
    link_button: {
      url: "/en/works/",
      newTab: false,
    },
    txt_button: "Explore More Case Studies",
    color: "#CA2033",
  },
];

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;
  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Block configuration" initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>
    </>
  );
};

const DragHandle = sortableHandle(() => (
  <span className="admin-buttom-move-item">
    <span class="dashicons dashicons-move"></span>
  </span>
));

const SortableItem = SortableElement((props) => {
  const { object, data_key, attributes, setAttributes, handlerDelete } = props;

  return (
    <div
      className="contact-btn"
      style={{
        background: object?.color ? object?.color : "#CA2033",
      }}
    >
      <div className="box">
        <button
          onClick={() => handlerDelete(data_key)}
          className="admin-buttom-delete-item"
        >
          <span class="dashicons dashicons-no"></span>
        </button>
        <DragHandle />
        <BaseColorControl
          value={object?.color || "#CA2033"}
          colors={[
            { name: "Màu 1", color: "#F3F4FD" },
            { name: "Màu 2", color: "#EDFAFE" },
            { name: "Màu 3", color: "#3A5A98" },
          ]}
          onChange={(value) => {
            let items = [...attributes?.items];
            let item = { ...object, color: value };
            items[data_key] = item;
            setAttributes({ items: items });
          }}
        />

        <BaseLinkControl
          value={object?.link_button || ""}
          onChange={(value) => {
            let atts = [...attributes.items];
            atts[data_key]["link_button"] = value;
            setAttributes({ items: atts });
          }}
        />
      </div>
      <div className="box-button">
        <RichText
          tagName="p"
          className="btn-learn-more"
          value={object.txt_button}
          allowedFormats={[]}
          placeholder="Nhập nội dung..."
          keepPlaceholderOnFocus={true}
          onChange={(value) => {
            let atts = [...attributes.items];
            atts[data_key]["txt_button"] = value;
            setAttributes({ items: atts });
          }}
        />
      </div>
    </div>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;
  return (
    <div className="contact">
      {items &&
        items.map(function (object, index) {
          return (
            <SortableItem
              key={`item-${index}`}
              value={object}
              object={object}
              index={index}
              data_key={index}
              attributes={attributes}
              setAttributes={setAttributes}
              handlerDelete={handlerDelete}
            />
          );
        })}

      <div className="item button-add">
        <div className="wrapper">
          <button
            onClick={() => handlerAdd()}
            className="admin-buttom-add-item"
          >
            <span class="dashicons dashicons-plus-alt2"></span>
          </button>
        </div>
      </div>
    </div>
  );
});

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });

  const handlerAdd = function () {
    let datas = [...attributes.items];
    datas.push({
      txt_button: "",
      link_button: "#",
    });
    setAttributes({ items: datas });
  };

  const handlerDelete = function (index) {
    let datas = [...attributes.items];
    datas.splice(index, 1);
    setAttributes({ items: datas });
  };

  const handlerOnSortEnd = ({ oldIndex, newIndex }) => {
    let items = [...attributes?.items];
    setAttributes({
      items: arrayMoveImmutable(items, oldIndex, newIndex),
    });
  };

  return (
    <Fragment>
      <div className="block block-contact-button block-contact-button-admin">
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="background" style={data?.block || {}}></div>
            <div className="wrapper-item">
              <div className="cover">
                <div className="into">
                  <RichText
                    tagName="div"
                    className="ttl fs-0"
                    placeholder="Nhập nội dung..."
                    value={attributes?.data?.title || ""}
                    onChange={(value) => {
                      setAttributes({
                        data: { ...attributes?.data, title: value },
                      });
                    }}
                    allowedFormats={["core/heading"]}
                  />
                  <div class="desc">
                    <InnerBlocks
                      allowedBlocks={["core/paragraph", "core/heading"]}
                    />
                  </div>
                </div>
                <div className="contact">
                  <SortableList
                    items={attributes?.items}
                    onSortEnd={handlerOnSortEnd}
                    axis="xy"
                    helperClass="hold-item-blockchain"
                    hideSortableGhost={true}
                    lockOffset={["100%"]}
                    useDragHandle
                    attributes={attributes}
                    setAttributes={setAttributes}
                    handlerAdd={handlerAdd}
                    handlerDelete={handlerDelete}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    setDefaultAttributes({
      attributes,
      setAttributes,
      dataDefault: {
        config: configDefault,
        slider: sliderDefault,
        data: dataDefault,
        items: itemsDefault,
      },
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
