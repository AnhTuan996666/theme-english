import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT  } from "../../config/define";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { setDefaultAttributes } from "../../helpers/functions";
import { ImageVideoSingle } from "../../components/image-video-upload";



const dataDefault = {
  ttl: '<strong class="color">The Fox</strong> - The Mascot Of VietIS',
  desc: 'In Japanese Culture, the Fox is believed to be the messenger of the Inari God, the protector of rice cultivation. The fox is so flexible and intelligent that it can distinguish good and bad people based on their daily behaviors. Moreover, this sacred animal can wholeheartedly help people to fulfill their dreams with its magic and bring good luck to them.<br>'
    + '<br>We chose the Fox as the Mascot of our company because VietIS and the Fox share the same characteristics. They are flexibility, devotion, and bringing good luck to the people they serve.<br>'
    + '<br><strong><span class="color">Flexibility</span></strong>: We are flexible not only in the delivery process but also in ensuring our contracts can meet our customer’s requirements. Moreover, different resources will be allocated and utilized to meet the specific demands of our customers.<br>'
    + '<br><strong><span class="color">Devotion</span></strong>: Our team always tries their best to complete the projects on time and on budget by using the most advanced technology available. Our skilled engineers are required to constantly update their knowledge and improve their technical skills to ensure the best outcomes.<br>'
    + '<br><strong><span class="color">Good luck charm</span></strong>: Our services have aided many organizations in digitally transforming their business. It is estimated that 70% of customers using VietIS products and services have witnessed rapid growth in their businesses. We attribute this to the luck of our Inari fox.',
    img: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/thefox/the-fox.png',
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
                value={attributes?.data?.img || {}}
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
      <div class="block block-thefox block-thefox-admin" style={data?.block || {}}>
      <ProcessConfigVideo config={attributes?.config || {}} />
        <div class="container">
          <div class="wrapper">
            <div class="content">
              <RichText
                tagName="h4"
                className="title"
                value={attributes?.data?.ttl || ""}
                allowedFormats={ALLOWED_FORMATS_DEFAULT }
                placeholder="Title"
                keepPlaceholderOnFocus={true}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, ttl: value } });
                }}
              />
              <RichText
                tagName="p"
                className="desc"
                value={attributes?.data?.desc || ""}
                allowedFormats={ALLOWED_FORMATS_DEFAULT }
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, desc: value } });
                }}
              />
            </div>
            <div class="image">
              <img src={ attributes?.data?.img?.url } alt="img" />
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
        data: dataDefault,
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

