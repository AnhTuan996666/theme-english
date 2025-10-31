import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ImageVideoSingle } from "../../components/image-video-upload";

const defaultData = {
  title: "<strong>AI Labo R&D – Solving Complex Challenges with AI Innovation</strong>",
  subtitle: "Transforming Ideas into AI-Driven Solutions",
  description: "<strong>Break Through Business Challenges with AI-Driven Innovation</strong>",
  sub_description: "From operational bottlenecks to data overload, businesses struggle to keep up with evolving market demands. \n\n" +
    "AI Labo R&D empowers you with cutting-edge AI solutions—turning inefficiencies into opportunities and driving sustainable growth",
  background_image: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-banner-bg.png',
    type: "image",
    alt: 'Background Image',
  },
  main_image: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-banner.png',
    type: "image",
    alt: 'Main Image',
  }
};

const FragmentBlock = ({ attributes, setAttributes }) => {
  const { data } = attributes;

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  const onSelectBackgroundImage = (media) => {
    setAttributes({
      data: {
        ...data,
        background_image: {
          url: media.url,
          alt: media.alt || '',
          type: "image"
        }
      }
    });
  };

  const onSelectMainImage = (media) => {
    setAttributes({
      data: {
        ...data,
        main_image: {
          url: media.url,
          alt: media.alt || '',
          type: "image"
        }
      }
    });
  };

  const onDeleteMainImage = () => {
    setAttributes({
      data: {
        ...data,
        main_image: {
          ...defaultData.main_image,
        }
      }
    });
  };

  const onDeleteBackgroundImage = () => {
    setAttributes({
      data: {
        ...data,
        background_image: {
          ...defaultData.background_image,
        }
      }
    });
  };

  return (
    <Fragment>
      <InspectorControls>
        <PanelBody title={__('Image Settings')}>
          <div className="block-sidebar-image">
            <div className="label">Background Image:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.background_image || {}}
                className="background"
                allowedTypes={["image"]}
                onChange={onSelectBackgroundImage}
                onDelete={onDeleteBackgroundImage}
              />
            </div>
          </div>
          <div className="block-sidebar-image">
            <div className="label">Main Image:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.main_image || {}}
                className="main"
                allowedTypes={["image"]}
                onChange={onSelectMainImage}
                onDelete={onDeleteMainImage}
              />
            </div>
          </div>
        </PanelBody>

        <PanelBody title={__("Block configuration")} initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>

      <div className="block block-solution-labo-banner" style={blockData?.block || {}}>
        {data?.background_image?.url && (
          <div className="labo-banner__background">
            <img src={data.background_image.url} alt={data.background_image.alt} />
          </div>
        )}

        <div className="container">
          <RichText
            tagName="div"
            className="labo-banner__title"
            value={data?.title || ''}
            onChange={(value) => {
              setAttributes({ data: { ...data, title: value } });
            }}
            placeholder={__("Enter title...", "vietis")}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />
          
          <RichText
            tagName="div"
            className="labo-banner__subtitle"
            value={data?.subtitle || ''}
            onChange={(value) => {
              setAttributes({ data: { ...data, subtitle: value } });
            }}
            placeholder={__("Enter subtitle...", "vietis")}
          />

          <div className="row">
            <div className="col-12 col-md-6 col-lg-5 col-xl-4">
              <div className="labo-banner-card">
                <div className="labo-banner-card__bubble">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>

                <div className="labo-banner-card__content">
                  <RichText
                    tagName="div"
                    className="description"
                    value={data?.description || ''}
                    onChange={(value) => {
                      setAttributes({ data: { ...data, description: value } });
                    }}
                    placeholder={__("Enter description...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />

                  <RichText
                    tagName="div"
                    className="sub-description"
                    value={data?.sub_description || ''}
                    onChange={(value) => {
                      setAttributes({ data: { ...data, sub_description: value } });
                    }}
                    placeholder={__("Enter sub description...", "vietis")}
                  />
                </div>

                <div className="labo-banner-card__bubble labo-banner-card__bubble--bottom">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-7 col-xl-8 d-flex align-items-center">
              <div className="labo-banner__image">
                {data?.main_image?.url && (
                  <img src={data.main_image.url} alt={data.main_image.alt} />
                )}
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
    if (!attributes.data.title || !attributes.data.subtitle) {
      setAttributes({
        data: defaultData,
        config: {}
      });
    }
  }, []);

  return (
    <div {...useBlockProps()}>
      <FragmentBlock attributes={attributes} setAttributes={setAttributes} />
    </div>
  );
}

