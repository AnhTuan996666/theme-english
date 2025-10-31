import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";
import "./editor.scss";
import { BaseColorControl } from "../../components/control";
import { arrayMoveImmutable } from "array-move";

const configDefault = {
  'backgroundType': 'color',
  'backgroundImage': 'linear-gradient(58.21deg, #F0F2F4 -0.21%, #EAF0FA 12.26%, #AFBEE6 30.12%, #A2B0E7 44.45%, #C9BFFA 64.35%, #F4F4F5 107.86%), linear-gradient(179.61deg, rgba(255, 255, 255, 0.6) -1.65%, rgba(212, 220, 241, 0) 125.33%);',
};

const sliderDefault = {};
const dataDefault = {
  title_001: '<strong>AT.R&D Azure Chat</strong>',
  subTitle: '<strong>Enhancing enterprise collaboration with AI-driven automation, security, and smart integrations</strong>',
  text: '<strong>AT.R&D Azure Chat </strong>is an AI-powered private chat solution built on Azure OpenAI Service. It enables organizations to deploy a secure, cost-effective AI chat system for employees, leveraging GPT-3, GPT-4, GPT-4o, and GPT-4-mini models. The solution ensures seamless user experience, advanced data security, and integration with enterprise knowledge bases.',
  img_001: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/banner-atr/img-01.png',
    type: "image",
  },
  img_002: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/banner-atr/img-02.png',
    type: "image",
  },
  img_003: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/banner-atr/img-03.png',
    type: "image",
  },
  text_key: "<strong>Key Benefits</strong>",
  is_show_bg_inquiry_form: false,
  is_show_bg_system: false
};

const itemsDefault = [
  {
    ttl: "<strong>AI-Powered Conversations</strong>",
    text: "Supports GPT-3, GPT-4, GPT-4o,<br> and GPT-4-mini for intelligent,<br> contextual responses.",
    note: [],
  },
  {
    ttl: "<strong>Seamless Integrations</strong>",
    text: "",
    note: [
      "Text-to-image generation using DALL·E.",
      "AI-powered document processing with File AI Document Intelligence.",
      "Advanced search capabilities using Cognitive Search & Vector Data."
    ],
  },
  {
    ttl: "<strong>Enterprise-Level<br>Customization</strong>",
    text: "",
    note: [
      "UI modifications tailored to the company's needs.",
      "Pre-defined prompts optimized for specific use cases."
    ],
  },
  {
    ttl: "<strong>Robust User Management</strong>",
    text: "",
    note: [
      "Role-based access control (RBAC) for managing company users.",
      "Secure data access with Azure cloud compliance standards."
    ],
  },
];

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;

  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Mở rộng" initialOpen={true}>
          <div className="block-sidebar-image">
            <div className="label">Hình ảnh:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.img_001 || {}}
                className="background"
                allowedTypes={["image"]}
                onChange={(media, value) => {
                  if (!media?.id) return;
                  let image = {
                    id: media?.id,
                    url: media?.url,
                    alt: media?.title,
                    type: media?.type,
                    filename: media?.filename,
                    mime: media?.mime,
                  };
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      img_001: image,
                    },
                  });
                }}
                onDelete={(value) => {
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      img_001: {},
                    },
                  });
                }}
              />
            </div>
          </div>
          <div className="block-sidebar-image">
            <div className="label">Hình nền:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.img_002 || {}}
                className="background"
                allowedTypes={["image"]}
                onChange={(media, value) => {
                  if (!media?.id) return;
                  let image = {
                    id: media?.id,
                    url: media?.url,
                    alt: media?.title,
                    type: media?.type,
                    filename: media?.filename,
                    mime: media?.mime,
                  };
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      img_002: image,
                    },
                  });
                }}
                onDelete={(value) => {
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      img_002: {},
                    },
                  });
                }}
              />
            </div>
          </div>
          <div className="mb-3 horizontal-wrap">
            <h2 className="ttl">Chọn kiểu hiển thị:</h2>
            <SelectControl
              value={
                attributes?.data?.is_show_bg_inquiry_form
                  ? "inquiry"
                  : attributes?.data?.is_show_bg_system
                    ? "system"
                    : "none"
              }
              options={[
                { label: "Không hiển thị", value: "none" },
                { label: "Hiển thị Inquiry Form", value: "inquiry" },
                { label: "Hiển thị System", value: "system" },
              ]}
              onChange={(value) => {
                setAttributes({
                  data: {
                    ...attributes.data,
                    is_show_bg_inquiry_form: value === "inquiry",
                    is_show_bg_system: value === "system",
                  },
                });
              }}
            />
          </div>
        </PanelBody>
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
  <button className="admin-buttom-move-item btn btn-success me-2">
    <span class="dashicons dashicons-move"></span>
  </button>
));

const SortableItem = SortableElement((props) => {
  const { object, data_key, attributes, setAttributes, handlerDelete } = props;

  return (
    <div className={attributes?.data?.is_show_bg_inquiry_form ? "bg-inquiry col-3" : "col-3"}>
      <div className="item" style={{ background: object?.color || "#fff" }}>
        <div className="box position-absolute z-3 d-flex">
          <DragHandle />
          {attributes?.data?.is_show_bg_inquiry_form && (
            <button
              onClick={() => handlerDelete(data_key)}
              className="admin-buttom-delete-item btn btn-success bg-danger me-2 border border-danger"
            >
              <span className="dashicons dashicons-no"></span>
            </button>
          )}
          <BaseColorControl
            value={object?.color || "#fff"}
            colors={[
              { name: "Màu 1", color: "#fff" },
              { name: "Màu 2", color: "#edfafe" },
              { name: "Màu 3", color: "#ebf5ff" },
              { name: "Màu 4", color: "#f3f4ff" },
            ]}
            onChange={(value) => {
              let items = [...attributes.items];
              items[data_key] = { ...items[data_key], color: value };
              setAttributes({ items });
            }}
          />
        </div>

        <div className="wrap" style={{ background: object?.color || "#fff" }}>
          <div className="title">
            <RichText
              tagName="span"
              className="ttl"
              placeholder="Enter your text"
              value={object?.ttl || ""}
              onChange={(value) => {
                let items = [...attributes.items];
                items[data_key] = { ...items[data_key], ttl: value };
                setAttributes({ items });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
            <div className="content">
              <RichText
                tagName="p"
                className="txt"
                placeholder="Enter your text"
                value={object?.text || ""}
                onChange={(value) => {
                  let items = [...attributes.items];
                  items[data_key] = { ...items[data_key], text: value };
                  setAttributes({ items });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>
          </div>

          <ul className="slug-list">
            {object?.note &&
              object.note.map((tech, techIndex) => (
                <li key={techIndex}>
                  <RichText
                    tagName="span"
                    value={tech}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    placeholder="Text .."
                    keepPlaceholderOnFocus={true}
                    onChange={(value) => {
                      let items = [...attributes.items];
                      items[data_key].note[techIndex] = value;
                      setAttributes({ items });
                    }}
                  />
                  <button
                    onClick={() => {
                      let items = [...attributes.items];
                      items[data_key].note.splice(techIndex, 1);
                      setAttributes({ items });
                    }}
                    className="admin-buttom-delete-item btn btn-info p-1"
                  >
                    <span className="dashicons dashicons-trash"></span>
                  </button>
                </li>
              ))}
            <button
              className="admin-buttom-add-item btn btn-success mt-3"
              onClick={() => {
                let items = [...attributes.items];
                items[data_key].note.push("");
                setAttributes({ items });
              }}
            >
              <span className="dashicons dashicons-plus-alt"></span>
            </button>
          </ul>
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
      {attributes?.data?.is_show_bg_inquiry_form && (
        <div className="col-3">
          <div className="wrap add item">
            <button
              onClick={() => handlerAdd()}
              className="admin-buttom-add-item btn btn-success"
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

  const handlerOnSortEnd = ({ oldIndex, newIndex }) => {
    let items = [...attributes?.items];
    setAttributes({
      items: arrayMoveImmutable(items, oldIndex, newIndex),
    });
  };

  const handlerAdd = function () {
    let datas = [...attributes.items];
    datas.push(
      {
        ttl: "",
        text: "",
        note: [],
      },
    );
    setAttributes({ items: datas });
  };

  const handlerDelete = function (index) {
    let datas = [...attributes.items];
    datas.splice(index, 1);
    setAttributes({ items: datas });
  };

  let data = processConfigBlock({
    config: attributes?.config || {},
  });

  return (
    <Fragment>
      <div
        className="block block-banner-atr block-banner-atr-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <img src={attributes?.data?.img_002?.url} alt="img-001" class="block-background-image" />
        <div className="container">
          <div className="text">
            <div className="title text-center">
              <RichText
                tagName="div"
                className="ttl_001 fs-0"
                placeholder="Nhập nội dung..."
                value={attributes?.data?.title_001 || ""}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, title_001: value } });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>
            <RichText
              tagName="div"
              className="sub-ttl fs-3"
              placeholder="Nhập nội dung..."
              value={attributes?.data?.subTitle || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, subTitle: value } });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
            <RichText
              tagName="div"
              className="txt fs-4"
              placeholder="Nhập nội dung..."
              value={attributes?.data?.text || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, text: value } });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
          </div>
          {!attributes?.data?.is_show_bg_system && (
            <div
              className={`
              position-relative
              ${attributes?.data?.is_show_bg_inquiry_form ? "bg-inquiry" : "banner-atr"}
              ${attributes?.data?.is_show_bg_system ? "bg-system" : "banner-atr "}
              `.trim()}
            >
              <div className="img">
                <RichText
                  tagName="div"
                  className="txt text-key fs-4"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.text_key || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, text_key: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
                <SortableList
                  items={attributes?.data?.is_show_bg_inquiry_form ? attributes?.items : attributes?.items.slice(0, 4)}
                  onSortEnd={handlerOnSortEnd}
                  axis="xy"
                  helperClass="slide-wrap"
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
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    if (!attributes.items || attributes.items.length === 0) {
      setDefaultAttributes({
        attributes,
        setAttributes,
        dataDefault: {
          config: configDefault,
          slider: sliderDefault,
          data: dataDefault,
          items: dataDefault.is_show_bg_inquiry_form ? itemsDefault : [...itemsDefault.slice(0, 4)],
        }
      });
    } else if (!attributes.data?.is_show_bg_inquiry_form && attributes.items.length > 4) {
      setAttributes({ items: [...attributes.items.slice(0, 4)] });
    }
  }, [attributes.data?.is_show_bg_inquiry_form]);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
