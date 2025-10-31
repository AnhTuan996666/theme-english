import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";

const defaultData = {
  title: "<strong>AI Labo R&D Process – How We Work with You</strong>",
};

const defaultItems = [
  {
    step: "<strong>Step 1</strong>",
    title: "<strong>AI Readiness Assessment</strong>",
    description: "Identify business pain points and AI opportunities.",
  },
  {
    step: "<strong>Step 2</strong>",
    title: "<strong>Prototype & AI Model Development</strong>",
    description: "Rapid development of AI solutions tailored to your needs.",
  },
  {
    step: "<strong>Step 3</strong>",
    title: "<strong>AI Integration & Optimization</strong>",
    description: "Deploy AI into existing workflows for maximum efficiency.",
  },
  {
    step: "<strong>Step 4</strong>",
    title: "<strong>Continuous Learning & Scaling</strong>",
    description: "AI models improve over time, evolving with your business.",
  },
];

const defaultConfig = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/video-process-background.mp4',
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
  const { data, items, config } = attributes;

  useEffect(() => {
    if (!data?.title || !items?.length || !config?.backgroundVideo?.url) {
      setAttributes({
        data: defaultData,
        items: defaultItems,
        config: defaultConfig,
      });
    }
  }, []);

  const handleUpdateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      [field]: value
    };
    setAttributes({ items: newItems });
  };

  const blockData = processConfigBlock({config});

  return (
    <div {...useBlockProps()}>
      <Control attributes={attributes} setAttributes={setAttributes} />
      <div
        className="block block-solution-process"
        style={blockData?.block || {}}
      >
        <div class="solution-process__video">
          {config?.backgroundVideo?.url && (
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
          )}
        </div>
        <div className="container">
          <RichText
            tagName="div"
            className="block-title text-center"
            value={data?.title || ''}
            onChange={(value) => 
              setAttributes({ 
                data: { ...data, title: value } 
              })
            }
            placeholder={__("Enter title...", "vietis")}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />

          <div className="solution-process__content">
            <div className="process-grid row justify-content-center">
              {items.map((item, index) => (
                <div className="process-item" key={index} data-step={index + 1}>
                  <div className="process-card">
                    <RichText
                      tagName="div"
                      className="step"
                      value={item.step}
                      onChange={(value) => handleUpdateItem(index, 'step', value)}
                      placeholder={__("Step number...", "vietis")}
                    />
                    <RichText
                      tagName="div"
                      className="title"
                      value={item.title}
                      onChange={(value) => handleUpdateItem(index, 'title', value)}
                      placeholder={__("Enter title...", "vietis")}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    />
                    <RichText
                      tagName="div"
                      className="description"
                      value={item.description}
                      onChange={(value) => handleUpdateItem(index, 'description', value)}
                      placeholder={__("Enter description...", "vietis")}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                    />
                  </div>
                </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit; 