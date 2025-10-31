import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";

const defaultData = {
  title: "<strong>Tailored Intelligence for Your Business with AI Integration</strong>",
  subtitle: "Your Challenges, Our AI-Powered Solutions",
};

const defaultConfig = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/video-hero-integration.mp4',
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
};

const Control = function ({ attributes, setAttributes }) {
  return (
    <InspectorControls>
      <PanelBody title={__("Video Settings", "vietis")} initialOpen={true}>
        <SelectControl
          label={__("Video Fit", "vietis")}
          value={attributes?.config?.videoObjectFit || "cover"}
          options={[
            { label: "Cover", value: "cover" },
            { label: "Contain", value: "contain" },
            { label: "Fill", value: "fill" },
          ]}
          onChange={(value) => {
            setAttributes({
              config: {
                ...attributes?.config,
                videoObjectFit: value,
              },
            });
          }}
        />
        
        <div className="block-sidebar-video">
          <div class="label">VIDEO</div>
          <div class="wrap">
            <ImageVideoSingle
              value={attributes?.config?.backgroundVideo || {}}
              className="background"
              allowedTypes={["video"]}
              onChange={(media) => {
                if (!media?.id) return;
                const video = {
                  id: media.id,
                  url: media.url,
                  type: media.type,
                  mime: media.mime,
                };
                setAttributes({
                  config: {
                    ...attributes?.config,
                    backgroundType: "video",
                    backgroundVideo: video,
                  },
                });
              }}
              onDelete={() => {
                setAttributes({
                  config: {
                    ...attributes?.config,
                    backgroundType: "none",
                    backgroundVideo: {},
                  },
                });
              }}
            />
          </div>
        </div>
      </PanelBody>
      <PanelBody title={__("Block configuration", "vietis")} initialOpen={true}>
        <ConfigBlock
          config={attributes?.config || {}}
          setAttributes={setAttributes}
          name="config"
        />
      </PanelBody>
    </InspectorControls>
  );
};

const Edit = ({ attributes, setAttributes }) => {
  const { data, config } = attributes;

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  useEffect(() => {
    if (!data?.title || !config?.backgroundVideo?.url) {
      setAttributes({
        data: defaultData,
        config: defaultConfig,
      });
    }
  }, []);

  // debugger;

  return (
    <div {...useBlockProps()}>
      <Control attributes={attributes} setAttributes={setAttributes} />
      
      <div className="block block-solution-hero" style={blockData?.block || {}}>
        <div className="container">
          <div className="wrap">
            <div className="row">
              <div className="col-12 col-lg-6 col-xl-5 order-2 order-lg-1 d-flex align-items-center">
                <div className="solution-hero__content">
                  <RichText
                    tagName="div"
                    className="solution-hero__title"
                    value={data?.title || ''}
                    onChange={(value) => 
                      setAttributes({ 
                        data: { ...data, title: value } 
                      })
                    }
                    placeholder={__("Enter title...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                  
                  <RichText
                    tagName="div"
                    className="solution-hero__subtitle"
                    value={data?.subtitle || ''}
                    onChange={(value) => 
                      setAttributes({ 
                        data: { ...data, subtitle: value } 
                      })
                    }
                    placeholder={__("Enter subtitle...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                </div>
              </div>
              
              <div className="col-12 col-lg-6 col-xl-7 order-1 order-lg-2">
                <div className="solution-hero__video">
                  {config?.backgroundVideo?.url && (
                    <div className="video-wrapper">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        style={{
                          objectFit: config?.videoObjectFit || 'cover'
                        }}
                      >
                        <source src={config.backgroundVideo.url} type={config.backgroundVideo.mime} />
                      </video>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit;
