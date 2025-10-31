import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, Button } from "@wordpress/components";
import { useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { 
  SortableContainer, 
  SortableElement,
  sortableHandle 
} from 'react-sortable-hoc';
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";

const defaultData = {
  title: "Our AI R&D <strong>Focus Areas</strong>",
};

const defaultItems = [
  {
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/ico-001.svg',
    title: "<strong>Generative AI & Large Language Models (LLMs)</strong>",
    description: "AI-driven content creation, chatbots, and intelligent document processing.",
  },
  {
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/ico-002.svg',
    title: "<strong>AI-Powered Data Analytics</strong>",
    description: "Uncover hidden patterns, predict trends, and gain a competitive edge.",
  },
  {
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/ico-003.svg',
    title: "<strong>Enterprise AI Integration</strong>",
    description: "AI solutions seamlessly embedded into workflows for automation.",
  },
  {
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/ico-004.svg',
    title: "<strong>Predictive AI & Machine Learning</strong>",
    description: "AI-powered forecasting for smarter decision-making.",
  },
  {
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/ico-005.svg',
    title: "<strong>AI Security & Private AI Development</strong>",
    description: "Ensure compliance, security, and ethical AI practices.",
  },
];

// Thêm DragHandle component
const DragHandle = sortableHandle(() => (
  <button type="button" className="btn btn-light btn-sort btn-sm" title="Sort">
    <span class="dashicons dashicons-move"></span>
  </button>
));

// Thêm SortableItem component
const SortableItem = SortableElement(({ itemIndex, value, onUpdateItem, onDelete }) => (
  <div className="col col-12 col-md-6 col-lg-4">
    <div className="solution-focus-area__item">
      <div className="solution-focus-area__controls">
        <DragHandle />
        <button
          type="button"
          className="btn btn-danger btn-sm delete"
          title="Delete"
          onClick={() => onDelete(itemIndex)}
        >
          <span class="dashicons dashicons-trash"></span>
        </button>
      </div>
      <div className="solution-focus-area__icon">
        <img src={value.icon} alt={value.title} />
      </div>
      <div className="solution-focus-area__content item-wrapper">
        <RichText
          tagName="div"
          className="title"
          value={value.title}
          onChange={(newTitle) => onUpdateItem(itemIndex, 'title', newTitle)}
          placeholder={__("Enter title...", "vietis")}
          allowedFormats={ALLOWED_FORMATS_DEFAULT}
        />
        <RichText
          tagName="div"
          className="description"
          value={value.description}
          onChange={(newDesc) => onUpdateItem(itemIndex, 'description', newDesc)}
          placeholder={__("Enter description...", "vietis")}
          allowedFormats={ALLOWED_FORMATS_DEFAULT}
        />
      </div>
    </div>
  </div>
));

// Thêm SortableList component
const SortableList = SortableContainer(({ items, onUpdateItem, onDelete }) => {
  return (
    <div className="solution-focus-area__list row">
      {items.map((value, index) => (
        <SortableItem
          key={`item-${index}`}
          index={index}
          itemIndex={index}
          value={value}
          onUpdateItem={onUpdateItem}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
});

const Control = function ({ attributes, setAttributes }) {
  return (
    <InspectorControls>
      <PanelBody title={__("Block configuration", "vietis")} initialOpen={true}>
        <ConfigBlock config={attributes?.config || {}} setAttributes={setAttributes} name="config" />
      </PanelBody>
    </InspectorControls>
  );
};
const Edit = ({ attributes, setAttributes }) => {
  const { data, items = [], config } = attributes;

  useEffect(() => {
    if (!data?.title || !items?.length) {
      setAttributes({
        data: defaultData,
        items: defaultItems,
      });
    }
  }, []);

  const handleUpdateItem = (index, field, value) => {
    if (typeof index !== 'number' || index < 0 || !Array.isArray(items)) return;

    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      [field]: value
    };
    
    setAttributes({ 
      ...attributes,
      items: newItems 
    });
  };

  const onSortEnd = ({ oldIndex, newIndex }) => {
    const newItems = Array.from(items);
    const [removed] = newItems.splice(oldIndex, 1);
    newItems.splice(newIndex, 0, removed);
    setAttributes({ items: newItems });
  };

  // Thêm hàm xử lý xóa item
  const handleDeleteItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setAttributes({ items: newItems });
  };

  const blockData = processConfigBlock({config});

  return (
    <div {...useBlockProps()}>
      <Control attributes={attributes} setAttributes={setAttributes} />
      <div className="block block-solution-focus-area" style={blockData?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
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

            <div className="solution-focus-area__content">
              <SortableList
                items={items}
                onSortEnd={onSortEnd}
                onUpdateItem={handleUpdateItem}
                onDelete={handleDeleteItem}
                axis="xy"
                useDragHandle
                helperClass="focus-area-item__dragging"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit; 