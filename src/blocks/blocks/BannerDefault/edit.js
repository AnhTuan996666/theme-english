import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSingle, ImageVideoSelect } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + '/assets/img/web/video/video-001.mp4',
    type: "video",
    mime: "video/mp4",
  },
  backgroundImage: {
    type: 'image',
    url: variables.RESOURCE_HOST + '/assets/img/web/banner-default.jpg',
  },
  backgroundSize: 'cover',
  backgroundPosition: 'center center',
  backgroundRepeat: 'no-repeat',
  videoObjectFit: "cover",
};
const sliderDefault = {};
const dataDefault = {
  title: '<strong>Get In Touch</strong>',
  subTitle: '<strong>Connect with us today to explore how we can innovate and grow toghether</strong>',
  img_001: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/banner/img-001.png',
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
        className="block block-banner-default block-banner-default-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <img src={ attributes?.data?.img_001?.url } alt="img-001" class="block-background-image" />
        <div className="container">
          <div className="wrap">
            <RichText
              tagName="div"
              className="title fs-0 text-break text-truncate-3"
              placeholder="Nhập nội dung..."
              value={attributes?.data?.title || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, title: value } });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />

            <RichText
              tagName="div"
              className="txt fs-4 text-break text-truncate-3"
              placeholder="Nhập nội dung..."
              value={attributes?.data?.subTitle || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, subTitle: value } });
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
