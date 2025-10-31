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

const configDefault = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + "/assets/img/web/block/work-flow/video-001.mp4",
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
};
const sliderDefault = {};
const dataDefault = {
  ttl: "<strong>Solution Implementation - <br>AI-Driven Project Planning Workflow</strong>",
  txt: "<strong>The WA2 System introduces AI-powered capabilities to transform the project planning process:</strong>",
};

const color = "linear-gradient(58.21deg, #F0F2F4 -0.21%, #EAF0FA 12.26%, #AFBEE6 30.12%, #A2B0E7 44.45%, #C9BFFA 64.35%, #F4F4F5 107.86%), linear-gradient(179.61deg, rgba(255, 255, 255, 0.6) -1.65%, rgba(212, 220, 241, 0) 125.33%)"

const itemsDefault = [
  {
    color: color,
    ttl: "<strong>User Input & Project Inquiry</strong>",
    txt: "Users provide initial project details via an inquiry form.AI analyzes input to understand key requirements.",
    note: [],
  },
  {
    color: color,
    note: [
      "AI suggests relevant project specifications based on predefined templates and historical data.",
      "Users can refine and confirm requirements.",
    ],
    ttl: "<strong>Automated Requirement Analysis</strong>",
    txt: "",
  },
  {
    color: color,
    ttl: "<strong>AI-Generated Project Blueprint</strong>",
    txt: "",
    note: [
      "System generates an initial project structure, including task breakdown, timelines, and necessary resources.",
      "Users review and adjust as needed.",
    ],
  },
  {
    color: color,
    ttl: "<strong>Automated Resource Allocation & Planning</strong>",
    txt: "",
    note: [
      "AI suggests relevant project specifications based on predefined templates and historical data.",
      "Users can refine and confirm requirements.",
    ],
  },
  {
    color: color,
    ttl: "<strong>Project Execution & Monitoring</strong>",
    txt: "",
    note: [
      "AI-driven dashboards track progress, risks, and bottlenecks.",
      "Automated reporting provides insights for decision-making.",
    ],
  },
  {
    color: color,
    ttl: "<strong>Continuous Optimization & AI Learning</strong>",
    txt: "",
    note: [
      "AI refines its recommendations over time based on completed projects.",
      "System provides ongoing insights for improving future workflows.",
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
    <div className="item">
      <div class="step">
        <span>Step</span>
        <span class="number">{data_key + 1}</span>
      </div>
      <div className="work-flow-item position-relative" style={{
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

        <div className="slug">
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
          <RichText
            tagName="div"
            className="text"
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
    <div className="border-between">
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
      ttl: "<strong>Tiêu đề</strong>",
      txt: "Nội dung",
      color: color,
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
        className="block block-work-flow block-work-flow-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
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
          <RichText
              tagName="p"
              className="txt fs-4"
              placeholder="Nhập nội dung..."
              value={attributes?.data?.txt || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, txt: value } });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />

          <div className="work-flow-box position-relative">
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
