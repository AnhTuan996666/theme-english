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
import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";
import "./editor.scss";
import { BaseLinkControl, BaseColorControl } from "../../components/control";
import { arrayMoveImmutable } from "array-move";

const configDefault = {
  backgroundType: "color",
  backgroundColor:
    "linear-gradient(135deg, rgb(239, 244, 248) 0%, rgb(239, 244, 248) 100%)",
};
const sliderDefault = {};
const dataDefault = {
  title_001: "<strong>Services</strong>",
  title_002: "<strong>Mobile Apps Development</strong>",
  description:
    "We are a leading mobile development team known for our expertise in creating both native and cross-platform applications. Utilize our mobile app development services to build responsive, visually stunning, and scalable apps. With us, you can be confident that your mobile app will effectively connect with your users.",
  banner_img: {
    url:
      variables.RESOURCE_HOST +
      "/assets/img/web/block/banner-service/banner_img.png",
    type: "image",
  },
  bg_img: {
    url: "",
    type: "image",
  },
  avt_video: {
    url:
      variables.RESOURCE_HOST +
      "/assets/img/web/block/banner-service/avt_video.png",
    type: "image",
  },
};
const itemsDefault = [
  {
    link_button: {
      url: "/en/contact/",
      newTab: false,
    },
    txt_button: "LET’S CONNECT",
    color: "#CA2033",
  },
  {
    link_button: {
      url: "/en/contact/",
      newTab: false,
    },
    txt_button: "LET’S CONNECT",
    color: "#3A5A98",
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
                value={attributes?.data?.banner_img || {}}
                className="background"
                allowedTypes={["image", "video"]}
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
                      banner_img: image,
                    },
                  });
                }}
                onDelete={(value) => {
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      banner_img: {},
                    },
                  });
                }}
              />
            </div>
          </div>
          {attributes?.data?.banner_img?.type === "video" && (
            <div className="block-sidebar-image pt-2">
              <div className="label">Hình đại diện video:</div>
              <div className="wrap">
                <ImageVideoSingle
                  value={attributes?.data?.avt_video || {}}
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
                        avt_video: image,
                      },
                    });
                  }}
                  onDelete={(value) => {
                    setAttributes({
                      data: {
                        ...attributes?.data,
                        avt_video: {},
                      },
                    });
                  }}
                />
              </div>
            </div>
          )}

          <div className="block-sidebar-image pt-2">
            <div className="label">Hình nền:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.bg_img || {}}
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
                      bg_img: image,
                    },
                  });
                }}
                onDelete={(value) => {
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      bg_img: {},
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
      <div
        className="block block-banner-service block-banner-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        {attributes?.data?.bg_img?.url && (
          <img
            src={attributes?.data?.bg_img?.url}
            alt="img-001"
            class="block-background-image"
          />
        )}

        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
                  className="ttl_002 fs-0"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.title_002 || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, title_002: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
                <RichText
                  tagName="div"
                  className="ttl_001 fs-3"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.title_001 || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, title_001: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
                <RichText
                  tagName="div"
                  className="desc"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.description || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, description: value },
                    });
                  }}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                />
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
            {attributes?.data?.banner_img?.url && (
              <div className="img">
                {attributes?.data?.banner_img?.type === "image" ? (
                  <>
                    <img
                      src={attributes?.data?.banner_img?.url}
                      alt="banner-img"
                    />
                  </>
                ) : (
                  <>
                    <img
                      src={attributes?.data?.avt_video?.url}
                      alt="avt_video"
                    />
                  </>
                )}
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
