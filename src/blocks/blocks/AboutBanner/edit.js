import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import {
  ConfigBlock,
  processConfigBlock,
  ProcessConfigVideo,
} from "../../components/config-block";
import { setDefaultAttributes } from "../../helpers/functions";
import { ImageVideoSingle } from "../../components/image-video-upload";

const sliderDefault = {};

const dataDefault = {
  ttl: "<strong>About us</strong>",
  txt: "We are very grateful for working with you.<br><br>Our company VietIS was established in 2009 in Hanoi, focusing on thehighly demanding quality markets such as Japanese and APAC. Wealways work hard, highly disciplined to provide reliable offshoresoftware services at affordable cost but high quality. We are offeringseveral services: <strong>Application Development/Maintenance, DigitalTransformation, UI/UX Design, Engineer Dispatch.</strong><br><br>Our broad experience allows us to create many type applications inmany type of platforms with front-end, web, mobile technologies andprogramming languages such as Java, PHP, Java Scripts, .NET, NodeJS ...and back-end enterprise applications, cloud computing solution withAWS, Microsoft Azure, Google Cloud. We have many engineers speakinggood Japanese, English to work with you from early stages of project asrequirement hearing, UI/ UX design to later stages as detailed design,coding, testing and deployment.<br><br><strong>We are looking forward to becoming your trusted tech- partner, wefeel happy and excited to see your products succeed on the marketand we are always available to support you.</strong>",
  role: "CEO <strong>Dang Dieu Linh</strong>",
  img_001: {
    url:
      variables.RESOURCE_HOST +
      "/assets/img/web/block/about-banner/about-img01.png",
    type: "image",
  },
  img_002: {
    url:
      variables.RESOURCE_HOST +
      "/assets/img/web/block/about-banner/about-banner.png",
    type: "image",
  },
};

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
          <div className="block-sidebar-image">
            <div className="label">Hình nền:</div>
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
        class="block block-about-banner block-about-banner-admin"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <img
          src={attributes?.data?.img_002?.url}
          alt="img-002"
          class="block-background-image"
        />
        <div class="container">
          <div class="wrapper">
            <div class="content">
              <RichText
                tagName="h3"
                className="ttl"
                value={attributes?.data?.ttl || ""}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
                placeholder="Title"
                keepPlaceholderOnFocus={true}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, ttl: value } });
                }}
              />

              <RichText
                tagName="p"
                className="txt"
                value={attributes?.data?.txt || ""}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
                placeholder="Title"
                keepPlaceholderOnFocus={true}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, txt: value } });
                }}
              />

              <div class="role">
                <RichText
                  tagName="p"
                  className="desc"
                  value={attributes?.data?.role || ""}
                  allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  placeholder="Title"
                  keepPlaceholderOnFocus={true}
                  onChange={(value) => {
                    setAttributes({
                      data: { ...attributes?.data, role: value },
                    });
                  }}
                />
              </div>
            </div>

            <div class="img">
              <img src={attributes?.data?.img_001?.url} alt="img-001" />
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
        slider: sliderDefault,
        data: dataDefault,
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
