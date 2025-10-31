import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSingle, ImageVideoSelect } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import { arrayMoveImmutable } from "array-move";
import { BaseColorControl } from "../../components/control";
import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";

const configDefault = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + "/assets/img/web/block/product-for/video-001.mp4",
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
  maxItems: 3,
};

const sliderDefault = {};

const dataDefault = {
  title: '<strong>Who is Kaiva for?</strong>',
}; 

const itemsDefault = [
  {
    image: {
      url: variables.RESOURCE_HOST + "/assets/img/web/block/product-for/img_001.jpg",
      type: "image",
    },
    ttl: "Businesses & HR Departments",
    txt: "Streamline hiring and employee development.",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + "/assets/img/web/block/product-for/img_002.jpg",
      type: "image",
    },
    ttl: "Job Candidates",
    txt: "Practice interviews and develop skills with Kaiva AI",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + "/assets/img/web/block/product-for/img_003.png",
      type: "image",
    },
    ttl: "Individuals",
    txt: "Upskill at your own pace before entering the workforce.",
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
    <div className="item position-relative item--fixed">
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
          <RichText
            tagName="div"
            className="ttl"
            value={object?.ttl}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
            placeholder="Họ và tên"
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
            className="txt"
            value={object?.txt}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
            placeholder="Họ và tên"
            keepPlaceholderOnFocus={true}
            onChange={(value) => {
              let items = [...attributes?.items];
              let item = { ...object, txt: value };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
          />
    </div>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;

  return (
    <div className="wrap">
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
        <div className="item">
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
        url:  variables.RESOURCE_HOST + '/assets/img/web/image-default.png',
        type: "image",
      },
      ttl: "<strong>Tiêu đề</strong>",
      txt: "Mô tả",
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
      <div className="block block-product-for block-product-for-admin" style={data?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="title position-relative fs-0">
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
          <SortableList
            items={attributes?.items}
            onSortEnd={handlerOnSortEnd}
            axis="xy"
            helperClass=""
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

