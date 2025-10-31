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
import {
  ImageVideoSingle,
  ImageVideoSelect,
} from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + "/assets/img/web/block/banner/video-002.mp4",
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
};
const sliderDefault = {};
const dataDefault = {
  title_001: "<strong>Unlock the Next Era of Intelligence with</strong>",
  title_002:
    '<strong><span class="custom-text-color animation-gradient text-color-gradient" style="--background-gradient: linear-gradient(82.27deg, #3A5A98 3.46%, #CA2033 129.25%);">Cutting-Edge Artificial Intelligence</span></strong>',
  subTitle: "Transforming the Way You Work",
  text: '<a href="#">Smarter Workflows, Smarter Decisions</a>',
  placeholder: "Hi, How can I help you?",
  img_001: {
    url: variables.RESOURCE_HOST + "/assets/img/web/block/banner/img-001.png",
    type: "image",
  },
  img_002: {
    url: variables.RESOURCE_HOST + "/assets/img/web/block/banner/img-002.png",
    type: "image",
  },
};
const itemsDefault = [];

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
          <div className="block-sidebar-image">
            <div className="label">Hình nền:</div>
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

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });
  return (
    <Fragment>
      <div
        className="block block-banner block-banner-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <img
          src={attributes?.data?.img_001?.url}
          alt="img-001"
          class="block-background-image"
        />
        <div className="container">
          <div className="wrap">
            <div className="text">
              <div className="title">
                <RichText
                  tagName="div"
                  className="ttl_001 fs-0"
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
              </div>
              <RichText
                tagName="div"
                className="sub-ttl fs-1"
                placeholder="Nhập nội dung..."
                value={attributes?.data?.subTitle || ""}
                onChange={(value) => {
                  setAttributes({
                    data: { ...attributes?.data, subTitle: value },
                  });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
              <RichText
                tagName="div"
                className="sub-ttl fs-1 fs-4"
                placeholder="Nhập nội dung..."
                value={attributes?.data?.text || ""}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, text: value } });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
              <div className="form">
                <RichText
                  tagName="div"
                  className="input"
                  placeholder="Nhập nội dung..."
                  value={attributes?.data?.placeholder || ""}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, placeholder: value },
                    });
                  }}
                  allowedFormats={[]}
                />
                <button type="submit">
                  <span className="material-symbols-outlined">east</span>
                </button>
              </div>
            </div>
            <div className="img">
              <img src={attributes?.data?.img_002?.url} alt="img-002" />
              <div className="animation">
                <span className="circle-fill"></span>
              </div>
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
