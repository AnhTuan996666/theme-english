import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";
import { BaseColorControl, BaseLinkControl } from "../../components/control";
import { arrayMoveImmutable } from "array-move";

import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";

const configDefault = {
  maxItems: 4,
};

const dataDefault = {
  title: "<strong>Discover Our Innovative</strong> Technology",
};

const itemsDefault = [
  {
    image: {
      url: "",
      type: "image",
    },
    video: {
      url:
        variables.RESOURCE_HOST + "/assets/img/web/block/product/video-001.mp4",
      type: "video",
    },
    title: "Kaiva",
    description: "AI-powered platform focusing on Recruitment, L&D",
    button: {
      link_button: {
        url: "/product/inquiryform",
      },
      txt_button: "Explore More",
    },
  },
  {
    image: {
      url:
        variables.RESOURCE_HOST + "/assets/img/web/block/product/img-001.png",
      type: "image",
    },
    video: {
      url: "",
      type: "video",
    },
    title: "V-Collab",
    description: "AI-Enhanced Productivity & Collaboration",
    button: {
      link_button: {
        url: "/product/inquiryform",
      },
      txt_button: "Explore More",
    },
  },
  {
    image: {
      url:
        variables.RESOURCE_HOST + "/assets/img/web/block/product/img-002.png",
      type: "image",
    },
    video: {
      url: "",
      type: "video",
    },
    title: "AT.R&D Azure Chat",
    description:
      "AI-Powered Enterprise Chat for R&D Collaboration with Azure OpenAI",
    button: {
      link_button: {
        url: "/product/inquiryform",
      },
      txt_button: "Explore More",
    },
  },
  {
    image: {
      url:
        variables.RESOURCE_HOST + "/assets/img/web/block/product/img-002.png",
      type: "image",
    },
    video: {
      url: "",
      type: "video",
    },
    title: "ATRD.P2 InquiryFormSales",
    description:
      "AI-Driven Sales Inquiry Management & Lead Qualification System",
    button: {
      link_button: {
        url: "/product/inquiryform",
      },
      txt_button: "Explore More",
    },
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
  <button className="admin-buttom-move-item">
    <span class="dashicons dashicons-move"></span>
  </button>
));

const SortableItem = SortableElement((props) => {
  const { object, data_key, attributes, setAttributes, handlerDelete } = props;

  return (
    <div className="col-3 mb-4">
      <div
        className="item position-relative item--fixed"
        style={{
          background: object?.color ? object?.color : "#fff",
        }}
      >
        <div className="box">
          <DragHandle />
          <button
            onClick={() => handlerDelete(data_key)}
            className="admin-buttom-delete-item"
          >
            <span class="dashicons dashicons-no"></span>
          </button>
          <BaseColorControl
            value={object?.color || "#fff"}
            colors={[
              { name: "Màu 1", color: "#fff" },
              { name: "Màu 2", color: "#edfafe" },
              { name: "Màu 3", color: "#ebf5ff" },
              { name: "Màu 4", color: "#f3f4Ff" },
            ]}
            onChange={(value) => {
              let items = Array.isArray(attributes?.items)
                ? [...attributes.items]
                : [];
              let item = { ...object, color: value };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
          />
        </div>

        <div className="img">
          <ImageVideoSingle
            value={
              object.video?.url
                ? object.video
                : object.image?.url
                ? object.image
                : {}
            }
            className="background"
            allowedTypes={["image", "video"]}
            onChange={(value) => {
              let items = [...attributes?.items];
              let item = {
                ...object,
                [value?.type === "video" ? "video" : "image"]: value,
              };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
            onDelete={() => {
              setAttributes({
                items: attributes?.items.map((item, index) =>
                  index === data_key ? { ...item, image: "", video: "" } : item
                ),
              });
            }}
          />
        </div>

        <div className="slug">
          <RichText
            tagName="div"
            className="ttl"
            value={object?.title}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
            placeholder="Tiêu đề"
            keepPlaceholderOnFocus={true}
            onChange={(value) => {
              let items = [...attributes?.items];
              let item = { ...object, title: value };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
          />
          <RichText
            tagName="div"
            className="txt"
            value={object?.description}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
            placeholder="Nội dung"
            keepPlaceholderOnFocus={true}
            onChange={(value) => {
              let items = [...attributes?.items];
              let item = { ...object, description: value };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
          />
          <div className="btn-more">
            <div className="box">
              <BaseLinkControl
                value={object?.button?.link_button || "{}"}
                onChange={(value) => {
                  let items = [...attributes?.items];
                  let updatedItem = {
                    ...items[data_key],
                    button: {
                      ...items[data_key].button,
                      link_button: value,
                    },
                  };
                  items[data_key] = updatedItem;

                  setAttributes({ items });
                }}
                onRemove={() => {
                  let items = [...attributes?.items];
                  items[data_key].button.link_button = "";
                  setAttributes({ items: items });
                }}
              />
            </div>
            <div className="box-button">
              <RichText
                tagName="p"
                className="btn-learn-more"
                value={
                  attributes?.items?.[data_key]?.button?.txt_button ||
                  itemsDefault[data_key]?.button?.txt_button
                }
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
                placeholder="Nhập nội dung..."
                keepPlaceholderOnFocus={true}
                onChange={(value) => {
                  const items = [...(attributes?.items || itemsDefault)];
                  const updatedItem = {
                    ...items[data_key],
                    button: {
                      ...items[data_key]?.button,
                      txt_button: value || "Explore More",
                    },
                  };
                  items[data_key] = updatedItem;
                  setAttributes({ items });
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;

  return (
    <div className="wrapper-item row">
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
      {items.length < configDefault.maxItems && (
        <div className="col-3">
          <div className="wrap add item">
            <button
              onClick={() => handlerAdd()}
              className="admin-buttom-add-item"
            >
              <span class="dashicons dashicons-plus-alt2"></span>
            </button>
          </div>
        </div>
      )}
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

    if (datas.length >= configDefault.maxItems) {
      return;
    }
    datas.push({
      image: {
        url: variables.RESOURCE_HOST + "/assets/img/web/image-default.png",
        type: "image",
      },
      video: "",
      title: "<strong>Tiêu đề</strong>",
      description: "Mô tả",
      button: {
        link_button: {
          url: "#",
        },
        txt_button: "Explore More",
      },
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
      <div
        className="block block-product block-product-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="title">
            <RichText
              tagName="span"
              className=""
              placeholder="Nhập nội dung..."
              value={attributes?.data?.title || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, title: value } });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
          </div>
          <div className="col-12 position-relative">
            <div className="container">
              <SortableList
                items={attributes?.items}
                onSortEnd={handlerOnSortEnd}
                axis="xy"
                helperClass="hold-item-certificate"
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
