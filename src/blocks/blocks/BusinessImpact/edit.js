import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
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

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  ttl: "<strong>Business Impact</strong>",
  is_show_item_three: false,
  is_show_item_two: false,
  items: [
    {
      color: "",
      image: {
        url: "",
        type: "",
      },
      ttl: "",
      txt: "",
    },
  ],
};

const itemsDefault = [
  {
    color: "#fff",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/business-impact/img-01.png',
      type: "image",
    },
    ttl: "<strong>Enhanced Team Collaboration</strong>",
    txt: "Secure, AI-powered chat for streamlined communication.",
    percent: "<strong>30%</strong>",
    note: [
      "<strong>50% Faster Project Scoping</strong>: The AI-driven system reduced the time needed to define project requirements from X hours to Y hours.",
      "<strong>30% Reduction in Manual Effort</strong>: Automated analysis eliminated redundant tasks, streamlining the requirement-gathering process."
    ],
  },
  {
    color: "#fff",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/business-impact/img-02.png',
      type: "image",
    },
    ttl: "<strong>Higher Efficiency</strong>",
    txt: "30% reduction in time spent<br> searching for information.",
    percent: "<strong>50%</strong>",
    note: [
      "<strong>95% Accuracy in Requirement Matching</strong>: AI-generated suggestions ensured better alignment with project objectives.",
      "<strong>80% Reduction in Errors: </strong>",
      "AI validation minimized misinterpretations and inconsistencies in project specifications."
    ],
  },
  {
    color: "#fff",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/business-impact/img-03.png',
      type: "image",
    },
    percent: "<strong>20%</strong>",
    note: [
      "<strong>3x Faster Decision-Making</strong>: Quick AI-generated recommendations enabled teams to finalize project requirements significantly faster.",
      "<strong>Seamless Integration with Project Management Tools</strong>Users experienced 25% fewer back-and-forth revisions.",
    ],
    ttl: "<strong>Cost Savings</strong>",
    txt: "Lower IT costs compared to traditional communication tools.",
  },
  {
    color: "#fff",
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/business-impact/img-04.png',
      type: "image",
    },
    ttl: "<strong>Scalability & Flexibility</strong>",
    txt: "Easily adaptable to future AI<br> advancements.",
    percent: "<strong>50%</strong>",
    note: [
      "<strong>20% Cost Savings</strong>: Optimized planning reduced unnecessary resource allocation and overhead costs.",
      "<strong>Higher User Adoption Rate</strong>90% of users reported improved workflow efficiency and ease of use.",
    ],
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
        <PanelBody title="Mở rộng" initialOpen={true}>
          <div className="mb-3 horizontal-wrap">
            <h2 className="ttl">Chọn kiểu hiển thị:</h2>
            <SelectControl
              value={
                attributes?.data?.is_show_item_three
                  ? "three"
                  : attributes?.data?.is_show_item_two
                    ? "two"
                    : "none"
              }
              options={[
                { label: "Hiện thị giao diện mặc định", value: "none" },
                { label: "Hiển thị giao diện 3 cột", value: "three" },
                { label: "Hiển thị giao diện 2 cột", value: "two" },
              ]}
              onChange={(value) => {
                setAttributes({
                  data: {
                    ...attributes.data,
                    is_show_item_three: value === "three",
                    is_show_item_two: value === "two",
                  },
                });
              }}
            />
          </div>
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
    <div className={`
      mb-4
      ${attributes?.data?.is_show_item_three ? "col-4" : ""}
      ${attributes?.data?.is_show_item_two ? "col-6" : ""}
      ${!attributes?.data?.is_show_item_three && !attributes?.data?.is_show_item_two ? "col-3" : ""}
    `.trim()}>
      <div className="business-item position-relative" style={{
        background: object?.color ? object?.color : "#fff",
      }}>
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
              let items = Array.isArray(attributes?.items) ? [...attributes.items] : [];
              let item = { ...object, color: value };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
          />
        </div>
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

        <div className="slug">
          {!attributes?.data?.is_show_item_three && (
            <RichText
              tagName="div"
              className="ttl"
              value={object?.ttl}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
              placeholder="Tiêu đề"
              keepPlaceholderOnFocus={true}
              onChange={(value) => {
                let items = [...attributes?.items];
                let item = { ...object, ttl: value };
                items[data_key] = item;
                setAttributes({ items: items });
              }}
            />
          )}
          {attributes?.data?.is_show_item_three && (
            <RichText
              tagName="div"
              className="percent"
              value={object?.percent}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
              placeholder="Tiêu đề"
              keepPlaceholderOnFocus={true}
              onChange={(value) => {
                let items = [...attributes?.items];
                let item = { ...object, percent: value };
                items[data_key] = item;
                setAttributes({ items: items });
              }}
            />
          )}
          {!attributes?.data?.is_show_item_two && (
            <RichText
              tagName="div"
              className="txt"
              value={object?.txt}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
              placeholder="Nội dung"
              keepPlaceholderOnFocus={true}
              onChange={(value) => {
                let items = [...attributes?.items];
                let item = { ...object, txt: value };
                items[data_key] = item;
                setAttributes({ items: items });
              }}
            />
          )}
          {attributes?.data?.is_show_item_two && (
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
          )}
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
      image: {
        url: variables.RESOURCE_HOST + '/assets/img/web/block/business-impact/img-01.png',
        type: "image",
      },
      ttl: "<strong>Tiêu đề</strong>",
      txt: "Nội dung",
      color: "#fff",
      percent: "100%",
      node: []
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
        className="block block-business block-business-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="row">
            <div className="col-12 left">
              <div className="title text-center">
                <RichText
                  tagName="h3"
                  className="ttl fs-0"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.ttl || ""}
                  onChange={(value) => {
                    setAttributes({ data: { ...attributes?.data, ttl: value } });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
              </div>

            </div>
            <div className="col-12 position-relative">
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
        config: configDefault,
        slider: sliderDefault,
        data: dataDefault,
        items: itemsDefault,
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
