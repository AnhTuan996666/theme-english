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
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";
import {
  SortableContainer,
  SortableElement,
  SortableHandle,
} from "react-sortable-hoc";
import { BaseColorControl } from "../../components/control";
import { arrayMoveImmutable } from "array-move";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: "<strong>Our Solution</strong>",
  desc: "Through a web application, we developed and maintained a customer service management system for the Supply System:",
  note: "This system enhances both customer experience and internal efficiency, reducing response time and improving data tracking.",
};
const itemsDefault = [
  {
    txt: "Automated Inquiry Handling via LINE API integration.",
    color: "#fff",
  },
  {
    txt: "Digital Documentation System for managing support queries and maintenance requests.",
    color: "#fff",
  },
  {
    txt: "Cloud-Based Deployment for scalability and reliability.",
    color: "#fff",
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

const DragHandle = SortableHandle(() => (
  <span className="admin-buttom-move-item">
    <span class="dashicons dashicons-move"></span>
  </span>
));

const SortableItem = SortableElement((props) => {
  const { object, data_key, attributes, setAttributes, handlerDelete } = props;
  let number = data_key + 1;

  return (
    <li
      class="item"
      key={number}
      style={{
        background: object?.color ? object?.color : "#fff",
      }}
    >
      <span class="number">{number < 10 ? "0" + number : number}</span>
      <div>
        <RichText
          value={object.txt}
          placeholder="Nhập nội dung..."
          keepPlaceholderOnFocus={true}
          onChange={(value) => {
            let atts = [...attributes.items];
            atts[data_key]["txt"] = value;
            setAttributes({ items: atts });
          }}
          allowedFormats={ALLOWED_FORMATS_DEFAULT}
        />
      </div>

      <div className="box">
        <button
          onClick={() => handlerDelete(data_key)}
          className="admin-buttom-delete-item"
        >
          <span class="dashicons dashicons-no"></span>
        </button>
        <DragHandle />
        <BaseColorControl
          value={object?.color || "#fff"}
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
      </div>
    </li>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;
  return (
    <ul class="list">
      {items.map((object, index) => {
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
    </ul>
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
      <div
        className="block block-casestudy-solution block-casestudy-solution-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <div className="ttl fs-0">
                  <RichText
                    tagName="span"
                    placeholder="Nhập nội dung..."
                    value={attributes?.data?.title || ""}
                    onChange={(value) => {
                      setAttributes({
                        data: { ...attributes?.data, title: value },
                      });
                    }}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                </div>
              </div>
              <RichText
                tagName="h4"
                className="desc fs-4"
                placeholder="Nhập nội dung..."
                value={attributes?.data?.desc || ""}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, desc: value },
                  });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>
          </div>
          <div class="wrapper-item">
            <SortableList
              items={attributes?.items}
              onSortEnd={handlerOnSortEnd}
              axis="xy"
              hideSortableGhost={true}
              lockOffset={["100%"]}
              useDragHandle
              attributes={attributes}
              setAttributes={setAttributes}
              handlerAdd={handlerAdd}
              handlerDelete={handlerDelete}
            />

            <RichText
              tagName="div"
              className="note"
              placeholder="Nhập nội dung..."
              value={attributes?.data?.note || ""}
              onChange={(value) => {
                setAttributes({
                  data: { ...attributes?.data, note: value },
                });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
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
