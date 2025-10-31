import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import { ImageVideoSingle } from "../../components/image-video-upload";
import "./editor.scss";

const configDefault = {
  backgroundType: "video",
  backgroundVideo: {
    url:
      variables.RESOURCE_HOST + "/assets/img/web/block/feedback/bg_default.mp4",
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
};
const swiperDefault = {};
const dataDefault = {
  title: "<strong>Testimonials from our clients</strong>",
};
const itemsDefault = [
  {
    img: {
      url:
        variables.RESOURCE_HOST +
        "/assets/img/web/block/feedback/feedback_avt1.jpg",
      type: "image",
    },
    text: "With AT.R&D WA2, our project scoping process was reduced from weeks to just a few hours. The AI-driven recommendations significantly improved our decision-making and planning speed.",
    name: "Senior Project Manager, A Tech Consulting Firm",
  },
  {
    img: {
      url:
        variables.RESOURCE_HOST +
        "/assets/img/web/block/feedback/feedback_avt2.png",
      type: "image",
    },
    text: "We highlight the cost savings associated with outsourcing to VietIS. The competitive pricing structure helps businesses reduce operational costs without compromising quality.",
    name: "Sophia B",
  },
  {
    img: {
      url:
        variables.RESOURCE_HOST +
        "/assets/img/web/block/feedback/feedback_avt3.jpg",
      type: "image",
    },
    text: "We have been working on the project together for over a year. We are very grateful because VietIS has development speed, abundant knowledge, and capability to foresee the project at the consultation stage.",
    name: "Michael H",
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

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });

  const [slideItem, setSlideItem] = useState(0);

  const handlerAdd = function () {
    let datas = [...attributes.items];
    datas.push({ img: {}, text: "", name: "" });
    setAttributes({ items: datas });

    handleShowSlide(attributes.items.length);
  };

  const handlerDelete = function (index) {
    let datas = [...attributes.items];
    datas.splice(index, 1);

    if (index == attributes.items.length - 1) {
      handleShowSlide(index - 1);
    }

    setAttributes({ items: datas });
  };

  const handleShowSlide = function (index) {
    setSlideItem(index);
    return;
  };

  return (
    <Fragment>
      <div
        className="block block-feedback block-feedback-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
                  className="ttl fs-0"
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
          <div className="wrapper-item">
            <div className="swiper js-slick-feedback">
              {attributes?.items.map((item, index) => {
                return (
                  <>
                    {slideItem == index && (
                      <div className="item">
                        <RichText
                          tagName="p"
                          className="txt"
                          value={item.text}
                          allowedFormats={ALLOWED_FORMATS_DEFAULT}
                          placeholder="Nhập nội dung đánh giá"
                          keepPlaceholderOnFocus={true}
                          onChange={(value) => {
                            if (!value) return "";
                            let att = [...attributes?.items];
                            att[index]["text"] = value.trim();
                            setAttributes({ items: att });
                          }}
                        />
                        <div className="author">
                          <RichText
                            tagName="span"
                            className="name"
                            value={item.name}
                            allowedFormats={ALLOWED_FORMATS_DEFAULT}
                            placeholder="Nhập tên người đánh giá"
                            keepPlaceholderOnFocus={true}
                            onChange={(value) => {
                              if (!value) return "";
                              let att = [...attributes?.items];
                              att[index]["name"] = value.trim();
                              setAttributes({ items: att });
                            }}
                          />
                          <ImageVideoSingle
                            value={item.img || {}}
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
                                  img: image,
                                },
                              });
                            }}
                            onDelete={(value) => {
                              setAttributes({
                                data: {
                                  ...attributes?.data,
                                  img: {},
                                },
                              });
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </>
                );
              })}
            </div>
            <ul className="dots">
              {attributes?.items &&
                attributes?.items.map((item, index) => {
                  return (
                    <li
                      className={`slick ${slideItem == index ? "active" : ""}`}
                    >
                      <button
                        className="btn"
                        onClick={() => handleShowSlide(index)}
                      ></button>

                      <button
                        onClick={() => handlerDelete(index)}
                        className={`admin-buttom-delete-item item-${index}`}
                      >
                        <span className="dashicons dashicons-no"></span>
                      </button>
                    </li>
                  );
                })}
              <li>
                <div className="item button-add">
                  <div className="wrap">
                    <button
                      onClick={() => handlerAdd()}
                      className="admin-buttom-add-item"
                    >
                      <span className="dashicons dashicons-plus-alt2"></span>
                    </button>
                  </div>
                </div>
              </li>
            </ul>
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
        swiper: swiperDefault,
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
