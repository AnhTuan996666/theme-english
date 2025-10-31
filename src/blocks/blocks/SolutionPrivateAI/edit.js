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
  title: "<strong>AI Private LLM by VietIS – The Solution to AI Challenges</strong>",
  subtitle: "With AI Private LLM, you own, train, and control an AI model designed exclusively for your business.\nNo third-party risks, no data leaks, fully customizable.",
  description: "<strong>How our Private LLM Solves Your Problems:</strong>",
};

const defaultItems = [
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-private-001.png',
    title: "<strong>100% Data Security & Compliance</strong>",
    description: "AI runs on your infrastructure (on-premise or private cloud), ensuring zero data leakage and full compliance with GDPR, ISO 27001, HIPAA."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-private-002.png',
    title: "<strong>AI That Understands Your Business</strong>", 
    description: "Custom-trained AI on your proprietary data, ensuring highly accurate, industry-specific results."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-private-003.png',
    title: "<strong>Fixed & Scalable Costs</strong>",
    description: "No pay-per-request API fees—reduce costs while scaling AI adoption."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-private-004.png',
    title: "<strong>Seamless Integration</strong>",
    description: "Works directly with your CRM, ERP, internal documentation, customer support, and BI systems."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-private-005.png',
    title: "<strong>Fast, Reliable, & Fully Controllable</strong>",
    description: "Runs within your IT environment for higher uptime, faster response, and complete control."
  },
  {
    thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/solution/private-llm/img-private-006.png',
    title: "<strong>Continuous Learning & Customization</strong>",
    description: "Unlike generic models, your AI evolves with your business, improving over time."
  }
];

const DragHandle = sortableHandle(() => (
  <button type="button" className="btn btn-light btn-sm" title="Sort">
    <span class="dashicons dashicons-move"></span>
  </button>
));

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

      <div className="thumbnail">
        {value.thumbnail ? (
          <img src={value.thumbnail} alt="Private AI Features" />
        ) : (
          <div className="placeholder">Upload image</div>
        )}
      </div>

      <div className="title">
        <div className="icon">
        <img src={`${variables.RESOURCE_HOST}/assets/img/web/block/solution/private-llm/ico-solution.svg`} alt="icon feature" />
        </div>
        <RichText
          tagName="div"
          value={value.title}
          onChange={(newTitle) => onUpdateItem(itemIndex, 'title', newTitle)}
          placeholder="Enter title..."
          allowedFormats={ALLOWED_FORMATS_DEFAULT}
        />
      </div>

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

const SortableList = SortableContainer(({ items, onUpdateItem, onDeleteItem, attributes, setAttributes }) => (
  <div className="solution-private-ai-features row">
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
      });
    }
  }, []);

  return (
    <div {...blockProps}>
      <InspectorControls>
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

      <div className="block block-solution-private-ai" style={blockData?.block || {}}>
        <div className="solution-private-ai__overlay"></div>
        <ProcessConfigVideo config={attributes?.config || {}} />
        
        <div className="container">
          <div className="solution-private-ai__header">
            <RichText
              tagName="div"
              className="solution-private-ai__title"
              value={data?.title || ''}
              onChange={(value) => setAttributes({ data: { ...data, title: value } })}
              placeholder="Enter title..."
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
            <RichText
              tagName="div"
              className="solution-private-ai__subtitle"
              value={data?.subtitle || ''}
              onChange={(value) => setAttributes({ data: { ...data, subtitle: value } })}
              placeholder="Enter subtitle..."
            />
          </div>

          <div className="solution-private-ai__content">
            <RichText
              tagName="div"
              className="solution-private-ai__description"
              value={data?.description || ''}
              onChange={(value) => setAttributes({ data: { ...data, description: value } })}
              placeholder="Enter description..."
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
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
              helperClass="feature-item__dragging"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit; 