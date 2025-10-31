import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import { ImageVideoSingle } from "../../components/image-video-upload";

const dataDefault = {
  ttl: '<strong><span>What We Guarantee</span> for Successful Businesses</strong>',
  txt: '<strong>Leverage technology to enhance the value of the business and provide clients with the best service possible.</strong><br></br>VIETIS provides a new creative platform to increase people’s creativity and productivity and support developers and companies in the next generation of technology. We aim to absorb the latest technology and innovative businesses with our own strength, create new value, and position ourselves as a globally reliable partner.',
  img: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/guarantee/guarantee_default.png',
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
      <div className="block block-guarantee" style={data?.block || {}}>
      <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="holder guarantee-inner">
          <div class="guarantee-head">
            <RichText
              tagName="h3"
              className="ttl"
              value={attributes?.data?.ttl || ""}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
              placeholder="description"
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
              placeholder="description"
              keepPlaceholderOnFocus={true}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, txt: value } });
              }}
            />
          </div>

          <div className="wrap">
            <img src={ attributes?.data?.img?.url } alt="img" />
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

