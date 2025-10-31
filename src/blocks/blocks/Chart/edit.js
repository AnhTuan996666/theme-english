import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import {
  PanelBody,
  __experimentalNumberControl as NumberControl,
} from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import { BaseLinkControl, BaseColorControl } from "../../components/control";
import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";
import { arrayMoveImmutable } from "array-move";
import "./editor.scss";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: "<strong>Key Performance Metrics</strong>",
};
const itemsDefault = [
  {
    xLabel: "Reduction in Manual Errors (%)",
    metrics: [
      {
        label: "Improvement (%)",
        color: "#97DABC",
        number: "1",
      },
      {
        label: "After Implementation",
        color: "#E78E8E",
        number: "2",
      },
      {
        label: "Before Implementation",
        color: "#6AA0DD",
        number: "3",
      },
    ],
  },
  {
    xLabel: "Time Saved on Project Planning (hrs)",
    metrics: [
      {
        label: "Improvement (%)",
        color: "#97DABC",
        number: "1",
      },
      {
        label: "After Implementation",
        color: "#E78E8E",
        number: "2",
      },
      {
        label: "Before Implementation",
        color: "#6AA0DD",
        number: "3",
      },
    ],
  },
  {
    xLabel: "User Satisfaction Score (out of 10)",
    metrics: [
      {
        label: "Improvement (%)",
        color: "#97DABC",
        number: "1",
      },
      {
        label: "After Implementation",
        color: "#E78E8E",
        number: "2",
      },
      {
        label: "Before Implementation",
        color: "#6AA0DD",
        number: "3",
      },
    ],
  },
  {
    xLabel: "Accuracy of Project Estimations (%)",
    metrics: [
      {
        label: "Improvement (%)",
        color: "#97DABC",
        number: "1",
      },
      {
        label: "After Implementation",
        color: "#E78E8E",
        number: "2",
      },
      {
        label: "Before Implementation",
        color: "#6AA0DD",
        number: "3",
      },
    ],
  },
  {
    xLabel: "Requirement Processing Time (hrs)",
    metrics: [
      {
        label: "Improvement (%)",
        color: "#97DABC",
        number: "1",
      },
      {
        label: "After Implementation",
        color: "#E78E8E",
        number: "2",
      },
      {
        label: "Before Implementation",
        color: "#6AA0DD",
        number: "3",
      },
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
  <span className="admin-buttom-move-item">
    <span class="dashicons dashicons-move"></span>
  </span>
));

const SortableItem = SortableElement((props) => {
  const { object, itemIndex, attributes, setAttributes, handlerDelete } = props;

  const handleUpdateDetail = (sectionIndex, itemIndex, field, value) => {
    const newDetails = [...attributes.items];
    newDetails[sectionIndex] = {
      ...newDetails[sectionIndex],
      metrics: newDetails[sectionIndex].metrics.map((item, idx) => {
        if (idx === itemIndex) {
          return {
            ...item,
            [field]: value,
          };
        }
        return item;
      }),
    };
    props.setAttributes({
      items: newDetails,
    });
  };

  const handleUpdateSectionTitle = (sectionIndex, value) => {
    const newDetails = [...attributes.items];
    newDetails[sectionIndex] = {
      ...newDetails[sectionIndex],
      xLabel: value,
    };
    props.setAttributes({
      items: newDetails,
    });
  };

  return (
    <div className="col-4 mb-4" key={itemIndex}>
      <div className="item position-relative item--fixed">
        <div className="box">
          <button
            onClick={() => handlerDelete(itemIndex)}
            className="admin-buttom-delete-item"
          >
            <span class="dashicons dashicons-no"></span>
          </button>
          <DragHandle />
        </div>
        <div className="slug">
          <RichText
            tagName="div"
            className="ttl"
            value={object?.xLabel}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
            placeholder="Tiêu đề"
            keepPlaceholderOnFocus={true}
            onChange={(value) => {
              handleUpdateSectionTitle(itemIndex, value);
            }}
          />
          <div className="group mt-4">
            {object.metrics?.map((section, sectionIndex) => {
              return (
                <div
                  className="group-item mb-2 p-2 position-relative"
                  style={{
                    background: section?.color ? section?.color : "#fff",
                  }}
                  key={sectionIndex}
                >
                  <div className="row mb-2">
                    <div className="label mb-2">
                      <strong>Sub Label:</strong>
                    </div>
                    <RichText
                      tagName="div"
                      value={section?.label}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                      placeholder="Sub Label"
                      keepPlaceholderOnFocus={true}
                      onChange={(value) => {
                        handleUpdateDetail(
                          itemIndex,
                          sectionIndex,
                          "label",
                          value
                        );
                      }}
                    />
                  </div>
                  <div className="row">
                    <div className="label mb-2">
                      <strong>Number data:</strong>
                    </div>
                    <NumberControl
                      value={section?.number}
                      onChange={(value) => {
                        handleUpdateDetail(
                          itemIndex,
                          sectionIndex,
                          "number",
                          value
                        );
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;
  return (
    <div class="wrapper-item row">
      {items.map((item, itemIndex) => {
        return (
          <SortableItem
            key={`item-${itemIndex}`}
            value={item}
            object={item}
            index={itemIndex}
            itemIndex={itemIndex}
            attributes={attributes}
            setAttributes={setAttributes}
            handlerDelete={handlerDelete}
          />
        );
      })}
      <div className="col-4 item button-add">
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
      xLabel: "",
      metrics: [
        {
          label: "Improvement (%)",
          color: "#97DABC",
          number: "",
        },
        {
          label: "After Implementation",
          color: "#E78E8E",
          number: "",
        },
        {
          label: "Before Implementation",
          color: "#6AA0DD",
          number: "",
        },
      ],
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
        className="block block-chart block-chart-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
                  className="fs-3"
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
          </div>
          <SortableList
            items={attributes?.items}
            onSortEnd={handlerOnSortEnd}
            axis="xy"
            helperClass="hold-item-ch"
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
