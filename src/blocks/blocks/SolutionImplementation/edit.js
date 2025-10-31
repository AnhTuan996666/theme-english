import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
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
  'backgroundImage': '#eff4f8',
};

const sliderDefault = {};
const dataDefault = {
  title_001: '<strong>Business Challenge</strong>',
  text: '<strong>Before implementing the AT.R&D WA2 System, businesses faced the following challenges:</strong>',
  img_001: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/bg-solution.png',
    type: "image",
  },
  img_002: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/bg-challenge.png',
    type: "image",
  },
  is_show_bg_inquiry_form: false,
  is_show_bg_system: false
};

const itemsDefault = [
  {
    ttl: "<strong>Azure Deployment</strong>",
    text: "Set up Azure infrastructure and environment.",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_001.png',
      type: "image",
    },
    note: [],
  },
  {
    ttl: "<strong>AI Model Selection</strong>",
    text: "Choose and configure AI models (GPT-3, GPT-4, GPT-4o, GPT-4-mini).",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_002.png',
      type: "image",
    },
    note: [],
  },
  {
    ttl: "<strong>Customization</strong>",
    text: "Adapt UI/UX, define prompts, and optimize for business needs.",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_003.png',
      type: "image",
    },
    note: [],
  },
  {
    ttl: "<strong>Data Integration</strong>",
    text: "Connect with organization’s data sources for AI-enhanced responses.",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_004.png',
      type: "image",
    },
    note: [],
  },
  {
    ttl: "<strong>Secure Access & Usage Tracking</strong>",
    text: "Manage users, set access controls, and monitor usage.",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_001.png',
      type: "image",
    },
    note: [],
  },
  {
    ttl: "<strong>Continuous Improvement & Optimization</strong>",
    text: "Analyze user interactions, gather feedback, retrain models, and refine responses.",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_001.png',
      type: "image",
    },
    note: [],
  },
];

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;

  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Mở rộng" initialOpen={true}>
          {!attributes?.data?.is_show_bg_system && (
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
          )}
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
                { label: "Hiện thị giao diện mặc định", value: "none" },
                { label: "Hiển thị giao diện 4 cột", value: "inquiry" },
                { label: "Hiển thị giao diện 2 cột", value: "system" },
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
    <div className={`mb-4 ${attributes?.data?.is_show_bg_inquiry_form
      ? "col-3"
      : attributes?.data?.is_show_bg_system
        ? "col-6"
        : "col-4"
      }`}>
      <div className={`item h-100 ${attributes?.data?.is_show_bg_system
        ? "item-two"
        : attributes?.data?.is_show_bg_inquiry_form
          ? "item-four"
          : ""
        }`} style={{ background: object?.color || "#fff" }}>
        <div className="box position-absolute z-3 d-flex">
          <DragHandle />
          {(attributes?.data?.is_show_bg_inquiry_form !== attributes?.data?.is_show_bg_system) && (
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

        <div className="wrap d-block" style={{ background: object?.color || "#fff" }}>
          <div className="step">{data_key < 10 ? "0" + (data_key + 1) : data_key}</div>
          {(attributes?.data?.is_show_bg_inquiry_form !== attributes?.data?.is_show_bg_system) && (
            <div className="img">
              <ImageVideoSingle
                value={object?.image || {}}
                className="background"
                allowedTypes={["image"]}
                onChange={(value) => {
                  let items = [...attributes?.items];
                  let item = { ...object, image: value };
                  items[data_key] = item;
                  setAttributes({ items: items });
                }}
                onDelete={() => {
                  let items = [...attributes?.items];
                  let item = { ...items[data_key], image: {} };
                  items[data_key] = item;
                  setAttributes({ items });
                }}
              />
            </div>
          )}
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
      {attributes?.data?.is_show_bg_inquiry_form || attributes?.data?.is_show_bg_inquiry_form && (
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
        image: {
          url: variables.RESOURCE_HOST + '/assets/img/web/block/solution-implementation/icon_001.png',
          type: "image",
        },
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
        className="block block-solution-pelement block-solution-pelement-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          {!attributes?.data?.is_show_bg_system && (
            <div className="text-end">
              <img
                src={attributes?.data?.img_001?.url}
                alt="img-001"
                class="w-50"
              />
            </div>
          )}
          {attributes?.data?.is_show_bg_system && (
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
                className="txt fs-4"
                placeholder="Nhập nội dung..."
                value={attributes?.data?.text || ""}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, text: value } });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>
          )}
          <div
            className={`
              position-relative mt-3
              ${attributes?.data?.is_show_bg_inquiry_form
                ? "grid-two"
                : attributes?.data?.is_show_bg_system
                  ? "grid-four d-flex"
                  : "grid-default"
              }
            `.trim()}
          >
            <div className="img">
              <SortableList
                items={attributes?.data?.is_show_bg_inquiry_form ? attributes?.items : attributes?.items.slice(0, 6)}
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
            {attributes?.data?.is_show_bg_system && (
              <div className="right position-relative">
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
                  onDelete={() => {
                    setAttributes({
                      data: {
                        ...attributes?.data,
                        img_002: {},
                      },
                    });
                  }}
                />
              </div>
            )}
          </div>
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
          items: dataDefault.is_show_bg_inquiry_form ? itemsDefault : [...itemsDefault.slice(0, 6)],
        }
      });
    } else if (!attributes.data?.is_show_bg_inquiry_form && attributes.items.length > 6) {
      setAttributes({ items: [...attributes.items.slice(0, 6)] });
    }
  }, [attributes.data?.is_show_bg_inquiry_form]);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
