import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText, MediaUpload, MediaUploadCheck } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { Button } from '@wordpress/components';

const defaultData = {
  title: "Our Proven <strong>AI Integration Approach</strong>",
  subtitle: "<strong>How AI Enhances Business Operations ?</strong>",
  background_image: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/img-integration-approach.png',
    type: "image",
    alt: 'AI Integration Approach',
  }
};

const defaultItems = [
  {
    title: "<strong>Data-Driven Insights</strong>",
    description: "AI-powered analytics provide real-time, predictive insights for smarter decision-making.",
  },
  {
    title: "<strong>AI-Powered Customer Interactions</strong>",
    description: "Leverage AI chatbots and virtual assistants for seamless customer engagement.",
  },
  {
    title: "<strong>Workflow Automation</strong>",
    description: "Reduce human errors and optimize operations with AI-driven process automation.",
  },
  {
    title: "<strong>Enterprise-Grade Security & Compliance</strong>",
    description: "AI models built with advanced security protocols and regulatory compliance.",
  },
];

const defaultConfig = {
  max_items: 6,
  min_items: 1
};

const ItemComponent = ({ item, index, handleUpdateItem, removeItem, config }) => (
  <div className="solution-approach-item">
    <RichText
      tagName="div"
      className="solution-approach-item__title"
      value={item.title || ''}
      onChange={(value) => handleUpdateItem(index, 'title', value)}
      placeholder="Enter title..."
    />
    <RichText
      tagName="div"
      className="solution-approach-item__desc"
      value={item.description || ''}
      onChange={(value) => handleUpdateItem(index, 'description', value)}
      placeholder="Enter description..."
    />
    <div className="solution-approach-item__actions btn-group btn-group-sm">
      <button
        type="button"
        className="btn btn-danger delete"
        title="Delete"
        onClick={() => removeItem(index)}
      >
        <span className="dashicons dashicons-no-alt"></span>
      </button>
    </div>
  </div>
);

const ItemList = ({ items, handleUpdateItem, removeItem, config, firstIndex = 0, isSecondColumn = false }) => (
  <div className={`solution-approach__wrapper ${isSecondColumn ? 'solution-approach__wrapper--second' : ''} solution-approach__wrapper--${firstIndex == 0 ? items.length : firstIndex}`}>
    {items.map((item, index) => (
      <ItemComponent
        key={`item-${index}`}
        index={firstIndex + index}
        item={item}
        handleUpdateItem={handleUpdateItem}
        removeItem={removeItem}
        config={config}
      />
    ))}
  </div>
);

const FragmentBlock = ({ attributes, setAttributes }) => {
  const { data, items, config } = attributes;

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  const handleUpdateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setAttributes({ items: newItems });
  };

  const addNewItem = () => {
    if (items.length >= config.max_items) return;
    const newItems = [...items];
    newItems.push({
      title: "New Item",
      description: "Enter description here",
    });
    setAttributes({ items: newItems });
  };

  const removeItem = (index) => {
    if (items.length <= config.min_items) return;
    const newItems = items.filter((_, i) => i !== index);
    setAttributes({ items: newItems });
  };

  // Tính toán số lượng item cho mỗi cột
  const itemsPerColumn = Math.ceil(items.length / 2);
  const firstColumnItems = items.slice(0, itemsPerColumn);
  const secondColumnItems = items.slice(itemsPerColumn);

  const onSelectImage = (media) => {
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

  const onDeleteImage = () => {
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
        <PanelBody title={__('Background Image Settings')}>
          <div className="block-sidebar-image">
            <div className="label">Background:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.background_image || {}}
                className="background"
                allowedTypes={["image"]}
                onChange={onSelectImage}
                onDelete={onDeleteImage}
              />
            </div>
          </div>
        </PanelBody>
        <PanelBody title={__('Items Settings')}>
          <Button
            variant="secondary" 
            onClick={addNewItem}
            disabled={items.length >= config.max_items}
          >
            {__('Add New Item')}
          </Button>
        </PanelBody>

        <PanelBody title={__("Block configuration", "vietis")} initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>

      <div className="block block-solution-approach" style={blockData?.block || {}}>
        <div className="container">
          <div className="wrap">
            <div className="solution-approach__header">
              <RichText
                tagName="p"
                className="solution-approach__title"
                placeholder="Enter title..."
                value={attributes?.data?.title || ""}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, title: value } });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
              <RichText
                tagName="p"
                className="solution-approach__subtitle"
                placeholder="Enter subtitle..."
                value={attributes?.data?.subtitle || ""}
                onChange={(value) => {
                  setAttributes({ data: { ...attributes?.data, subtitle: value } });
                }}
              />
            </div>
            <div class="row">
              <div class="col-12 col-md-6 col-lg-3 order-last order-lg-1">
                <ItemList
                  items={firstColumnItems}
                  handleUpdateItem={handleUpdateItem}
                  removeItem={removeItem}
                  config={config}
                  firstIndex={0}
                />
              </div>
              <div class="col-12 col-lg-6 order-first order-lg-2">
                <div class="solution-approach__image">
                  {data.background_image?.url && <img src={data.background_image?.url} alt={data.background_image?.alt} />}
                </div>
              </div>
              <div class="col-12 col-md-6 col-lg-3 order-last order-lg-3">
                <ItemList
                  items={secondColumnItems}
                  handleUpdateItem={handleUpdateItem}
                  removeItem={removeItem}
                  config={config}
                  isSecondColumn={true}
                  firstIndex={itemsPerColumn}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  )
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    if (!attributes.data || attributes.items?.length === 0) {
      setAttributes({
        data: defaultData,
        items: defaultItems,
        config: defaultConfig,
      });
    }
  }, []);

  return (
    <div {...useBlockProps()}>
      <FragmentBlock 
        attributes={attributes} 
        setAttributes={setAttributes}
      />
    </div>
  );
}

