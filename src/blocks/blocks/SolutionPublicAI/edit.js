import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText, MediaUpload } from "@wordpress/block-editor";
import { PanelBody, SelectControl, Button } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { 
  SortableContainer, 
  SortableElement,
  sortableHandle 
} from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';

const defaultData = {
  title: "<strong>AI Without Risks – Secure,\n Custom & Fully Under Your Control</strong>",
  subtitle: "Your AI, Your Data, Your Rules",
  description: "<strong>The Challenges Businesses Face</strong>",
  sub_description: "Public AI models introduce serious business risks:",
};

const defaultItems = [
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-public-001.png',
    title: "<strong>Data Privacy & Security Risks</strong>",
    description: "Sensitive business data exposed to third-party AI providers."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-public-002.png',
    title: "<strong>Generic AI Lacks Precision</strong>",
    description: "Public models provide irrelevant or inaccurate business insights.",
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-public-003.png',
    title: "<strong>Rising & Unpredictable AI Costs</strong>",
    description: "Expensive API fees grow as usage increases"
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-public-004.png',
    title: "<strong>Integration Challenges</strong>",
    description: "Standard AI models don't align with business workflows."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-public-005.png',
    title: "<strong>Regulatory Compliance Issues</strong>",
    description: "Public AI may violate GDPR, ISO 27001, HIPAA, or local regulations."
  },
]

const defaultConfig = {
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/video-background.mp4',
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
};

// DragHandle component
const DragHandle = sortableHandle(() => (
  <button type="button" className="btn btn-light btn-sm" title="Sort">
    <span class="dashicons dashicons-move"></span>
  </button>
));

// SortableItem component
const SortableItem = SortableElement(({ value, itemIndex, onUpdateItem, onDeleteItem }) => (
  <div className="col col-12 col-md-6 col-lg-4">
    <div className="item">
      <div className="item-controls">
        <DragHandle />
        <MediaUpload
          onSelect={(media) => {
            onUpdateItem(itemIndex, 'thumbnail', media.url);
          }}
          allowedTypes={["image"]}
          value={value?.id}
          render={({ open }) => (
            <button
              type="button"
              className="btn btn-info btn-modify"
              title="Change Image"
              onClick={open}
            >
              <span class="dashicons dashicons-format-image"></span>
            </button>
          )}
        />
        <button
          type="button"
          className="btn btn-danger btn-modify delete"
          title="Delete"
          onClick={() => onDeleteItem(itemIndex)}
        >
          <span class="dashicons dashicons-trash"></span>
        </button>
      </div>

      <div className="icon">
        <img src={`${variables.RESOURCE_HOST}/assets/img/web/block/solution/private-llm/ico-risk.svg`} alt="icon risk" />
      </div>

      <div className="thumbnail">
        {value.thumbnail ? (
          <img src={value.thumbnail} alt="Public AI Risks" />
        ) : (
          <div className="placeholder">Upload image</div>
        )}
      </div>

      <RichText
        tagName="div"
        className="title"
        value={value.title}
        onChange={(newTitle) => onUpdateItem(itemIndex, 'title', newTitle)}
        placeholder="Enter title..."
        allowedFormats={ALLOWED_FORMATS_DEFAULT}
      />

      <RichText
        tagName="div"
        className="description"
        value={value.description}
        onChange={(newDesc) => onUpdateItem(itemIndex, 'description', newDesc)}
        placeholder="Enter description..."
      />
    </div>
  </div>
));

// SortableList component
const SortableList = SortableContainer(({ items, onUpdateItem, onDeleteItem, attributes, setAttributes }) => (
  <div className="solution-public-ai-risks row">
    {items.map((value, index) => (
      <SortableItem
        key={`item-${index}`}
        index={index}
        value={value}
        itemIndex={index}
        onUpdateItem={onUpdateItem}
        onDeleteItem={onDeleteItem}
        attributes={attributes}
        setAttributes={setAttributes}
      />
    ))}
  </div>
));

const Edit = ({ attributes, setAttributes }) => {
  const { data, config, items } = attributes;
  const blockProps = useBlockProps();

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  const onUpdateItem = (index, key, value) => {
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      [key]: value
    };
    setAttributes({ items: newItems });
  };

  const onDeleteItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setAttributes({ items: newItems });
  };

  const onSortEnd = ({ oldIndex, newIndex }) => {
    setAttributes({
      items: arrayMoveImmutable(items, oldIndex, newIndex)
    });
  };

  const addNewItem = () => {
    setAttributes({
      items: [
        ...items,
        {
          thumbnail: '',
          title: 'New Item Title',
          description: 'New item description'
        }
      ]
    });
  };

  useEffect(() => {
    if (!data || !items?.length) {
      setAttributes({
        data: defaultData,
        items: defaultItems,
        config: defaultConfig,
      });
    }
  }, []);

  return (
    <div {...blockProps}>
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
            <div className="label">VIDEO</div>
            <div className="wrap">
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

        <PanelBody title={__("Block Configuration", "vietis")}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>

        <PanelBody title={__('Items Management')}>
          <Button
            isPrimary
            onClick={addNewItem}
          >
            {__('Add New Item')}
          </Button>
        </PanelBody>
      </InspectorControls>

      <div className="block block-solution-public-ai" style={blockData?.block || {}}>
        <div className="solution-public-ai__overlay"></div>
        <ProcessConfigVideo config={attributes?.config || {}} />
        
        <div className="container">
          <div className="solution-public-ai__header">
            <RichText
              tagName="div"
              className="solution-public-ai__title"
              value={data?.title || ''}
              onChange={(value) => setAttributes({ data: { ...data, title: value } })}
              placeholder="Enter title..."
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
            <RichText
              tagName="div"
              className="solution-public-ai__subtitle"
              value={data?.subtitle || ''}
              onChange={(value) => setAttributes({ data: { ...data, subtitle: value } })}
              placeholder="Enter subtitle..."
            />
          </div>

          <div className="solution-public-ai__content">
            <RichText
              tagName="div"
              className="solution-public-ai__description"
              value={data?.description || ''}
              onChange={(value) => setAttributes({ data: { ...data, description: value } })}
              placeholder="Enter description..."
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
            <RichText
              tagName="div"
              className="solution-public-ai__sub-description"
              value={data?.sub_description || ''}
              onChange={(value) => setAttributes({ data: { ...data, sub_description: value } })}
              placeholder="Enter sub description..."
            />

            <SortableList
              items={items}
              onUpdateItem={onUpdateItem}
              onDeleteItem={onDeleteItem}
              attributes={attributes}
              setAttributes={setAttributes}
              onSortEnd={onSortEnd}
              useDragHandle
              axis="xy"
              helperClass="risk-item__dragging"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit;

