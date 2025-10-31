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

const dataDefault = {
  img_background: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/about-certificate/certificate_bg.png',
    type: "image",
  },
  icon: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/about-certificate/certificate_ico.png',
    type: "image",
  },
};

const itemsDefault = [
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/about-certificate/certificate_img01.png',
      type: "image",
    },
    ttl: "<strong>ISO 27001 Certification System</strong>",
    txt: "This is a system to certify businesses that have established an information security management system (ISMS) that meets the requirements of ISO27001, appropriately implement control measures for information security, and properly manage risks. Businesses certified by a certification body are permitted to use “ISO27001”.",
    color: "#fff",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/about-certificate/certificate_img02.png',
      type: "image",
    },
    ttl: "<strong>CMMI Level 3 Certificate</strong>",
    txt: "Based on the CMMI (the system development organization’s process improvement model and evaluation methodology), the entire organization worked to improve the software development process and reached Level 3 in February 2019.",
    color: "#fff",
  },
];


const Control = function ({ props }) {
  const { attributes, setAttributes } = props;
  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Mở rộng" initialOpen={true}>
          <div className="block-sidebar-image">
            <div className="label">Hình nền:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.img_background || {}}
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
                      img_background: image,
                    },
                  });
                }}
                onDelete={(value) => {
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      img_background: {},
                    },
                  });
                }}
              />
            </div>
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
  <span className="admin-buttom-move-item">
    <span class="dashicons dashicons-move"></span>
  </span>
));

const SortableItem = SortableElement((props) => {
  const { object, data_key, attributes, setAttributes, handlerDelete } = props;

  return (
    <div className="item">
      <div
        className="wrap"
        style={{
          background: object?.color ? object?.color : "#F3F4FD",
        }}
      >
        <div className="icon">
          <img
            src={attributes?.data?.icon.url} alt=""
          />
        </div>
        <button
          onClick={() => handlerDelete(data_key)}
          className="admin-buttom-delete-item"
        >
          <span class="dashicons dashicons-no"></span>
        </button>
        <DragHandle />
        <BaseColorControl
          value={object?.color || "#F3F4FD"}
          colors={[
            { name: "Màu 1", color: "#F3F4FD" },
            { name: "Màu 2", color: "#EDFAFE" },
            { name: "Màu 3", color: "#EBF5FF" },
            { name: "Màu 4", color: "#FFFFFF" },
          ]}
          onChange={(value) => {
            let items = [...attributes?.items];
            let item = { ...object, color: value };
            items[data_key] = item;
            setAttributes({ items: items });
          }}
        />
        <div className="image">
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
        <div className="text">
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
        </div>
      </div>
    </div>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;

  return (
    <div className="wrapper-item">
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
        <div className="wrap">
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
        url: variables.RESOURCE_HOST + '/assets/img/web/image-default.png',
        type: "image",
      },
      ttl: "<strong>Tiêu đề</strong>",
      txt: "Nội dung",
      color: "#F3F4FD"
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
      <div className="block block-about-certificate block-about-certificate-admin" style={data?.block || {}}>
        <div className="overlay" style={data?.block || {}}></div>
        <div className="img-bg">
          <img className="img" src={attributes?.data?.img_background?.url } alt="img_background" />
        </div>
        <ProcessConfigVideo config={attributes?.config || {}} />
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

