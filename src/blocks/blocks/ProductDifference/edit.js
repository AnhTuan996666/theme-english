import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, Button, TextControl } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { 
  SortableContainer, 
  SortableElement,
  sortableHandle 
} from 'react-sortable-hoc';

const defaultData = {
  title: "Why Choose V-Collab?",
};

const defaultItems = [
  {
    category: "<strong>AI-Driven Collaboration",
    col_1: "Scattered emails & messages",
    col_1_1: "Missed tasks & unclear responsibilities",
    col_1_2: "Repetitive manual updates",
    col_2: "AI organizes & prioritizes tasks",
    col_2_1: "Centralized real-time discussions",
    col_2_2: "Automated follow-ups & smart reminders",
  },
  {
    category: "<strong>Centralized Knowledge Hub</strong>",
    col_1: "Files lost in multiple platforms",
    col_1_1: "Information silos across teams",
    col_1_2: "Wasted time searching for documents",
    col_2: "AI-powered search for instant document retrieval",
    col_2_1: "Smart tagging & categorization",
    col_2_2: "AI-suggested learning materials",
  },
  {
    category: "<strong>Productivity & Workflow Automation</strong>",
    col_1: "Manual scheduling & task management",
    col_1_1: "Repetitive approvals & follow-ups",
    col_1_2: "Unstructured work processes",
    col_2: "AI organizes & prioritizes tasks",
    col_2_1: "Centralized real-time discussions",
    col_2_2: "Automated follow-ups & smart reminders",
  },
  {
    category: "<strong>Integration & Security</strong>",
    col_1: "Multiple disconnected tools",
    col_1_1: "Security risks with manual access controls",
    col_1_2: "Compliance challenges",
    col_2: "API integration with HR, project management & CRM tools",
    col_2_1: "Encrypted data & role-based access",
    col_2_2: "Compliance with enterprise-grade security standards",
  },
];


const defaultConfig = {
  difference_category: "Feature", 
  col_1_title: "Before V-Collab",
  col_2_title: "With V-Collab",
  backgroundType: "video",
  backgroundVideo: {
    url: variables.RESOURCE_HOST + "/assets/img/web/block/product-difference/video-001.mp4",
    type: "video",
    mime: "video/mp4",
  },
  videoObjectFit: "cover",
};

// Add DragHandle component
const DragHandle = sortableHandle(() => (
  <span 
    className="dashicons dashicons-menu" 
    style={{ cursor: 'grab', marginRight: '8px' }}
  />
));

// Add SortableItem component
const SortableItem = SortableElement(({ value, onDelete }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px',
    marginBottom: '8px',
    backgroundColor: '#f0f0f0',
    borderRadius: '4px'
  }}>
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <DragHandle />
      <RichText.Content 
        tagName="span" 
        value={value.category || __('(No title)', 'vietis')} 
      />
    </div>
    <Button
      isDestructive
      icon="trash"
      onClick={() => onDelete(value)}
    />
  </div>
));

// Add SortableList component
const SortableList = SortableContainer(({ items, onSortEnd, onDelete }) => (
  <div>
    {items.map((value, index) => (
      <SortableItem
        key={`item-${index}`}
        index={index}
        value={value}
        onSortEnd={onSortEnd}
        onDelete={onDelete}
      />
    ))}
  </div>
));

const Edit = ({ attributes, setAttributes }) => {
  const { data, items, config } = attributes;
  const [newCategory, setNewCategory] = useState('');

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  useEffect(() => {
    if (!data || !items?.length || !config) {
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

  const onSortEnd = ({ oldIndex, newIndex }) => {
    const newItems = Array.from(items);
    const [removed] = newItems.splice(oldIndex, 1);
    newItems.splice(newIndex, 0, removed);
    setAttributes({ items: newItems });
  };

  const handleDeleteCategory = (itemToDelete) => {
    const newItems = items.filter(item => item !== itemToDelete);
    setAttributes({ items: newItems });
  };

  const handleAddCategory = () => {
    if (!newCategory.trim()) return;

    const newItem = {
      category: newCategory,
      col_1: '',
      col_1_1: '',
      col_1_2: '',
      col_2: '',
      col_2_1: '',
      col_2_2: ''
    };

    setAttributes({
      items: [...items, newItem]
    });
    setNewCategory('');
  };

  return (
    <div {...useBlockProps()}>
      <InspectorControls>
        <PanelBody title={__('Table Settings')}>
          <RichText
            tagName="p"
            label="difference Category"
            value={config?.difference_category || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, difference_category: value } 
            })}
            placeholder="Enter difference category..."
          />
          <RichText
            tagName="p"
            label="Column 1 Label"
            value={config?.col_1_title || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, col_1_title: value } 
            })}
            placeholder="Enter row 1 label..."
          />
          <RichText
            tagName="p"
            label="Column 2 Label"
            value={config?.col_2_title || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, col_2_title: value } 
            })}
            placeholder="Enter row 2 label..."
          />
        </PanelBody>

        <PanelBody title={__('Category Management', 'vietis')}>
          <SortableList
            items={items}
            onSortEnd={onSortEnd}
            onDelete={handleDeleteCategory}
            useDragHandle
            helperClass="sorting-helper"
          />

          <div style={{ marginTop: '16px' }}>
            <TextControl
              value={newCategory}
              onChange={setNewCategory}
              placeholder={__('Enter new category name...', 'vietis')}
            />
            <Button
              variant="primary"
              onClick={handleAddCategory}
              disabled={!newCategory.trim()}
              style={{ marginTop: '8px', width: '100%' }}
            >
              {__('Add Category', 'vietis')}
            </Button>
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

      <div className="block block-product-difference" style={blockData?.block || {}}>
      <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="wrap">
            <div className="difference__header position-relative">
              <RichText
                tagName="div"
                className="difference__title text-white "
                value={data.title || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, title: value } 
                })}
                placeholder="Enter title..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>

            <div className="difference__table">
              <table>
                <thead>
                  <tr>
                    <th>
                      <RichText
                        tagName="span"
                        value={config?.difference_category || ''}
                        onChange={(value) => setAttributes({ 
                          config: { ...config, difference_category: value } 
                        })}
                        placeholder="Enter category..."
                      />
                    </th>
                    <th>
                      <RichText
                        tagName="span"
                        value={config?.col_1_title || ''}
                        onChange={(value) => setAttributes({ 
                          config: { ...config, col_1_title: value } 
                        })}
                        placeholder="Enter column 1 title..."
                      />
                    </th>
                    <th>
                      <RichText
                        tagName="span"
                        value={config?.col_2_title || ''}
                        onChange={(value) => setAttributes({ 
                          config: { ...config, col_2_title: value } 
                        })}
                        placeholder="Enter column 2 title..."
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={index}>
                      <th>
                        <div className="table-item">
                          <RichText
                            tagName="div"
                            value={item.category || ''}
                            onChange={(value) => handleUpdateItem(index, 'category', value)}
                            placeholder="Enter category..."
                          />
                        </div>
                      </th>
                      <td>
                        <div className="table-item table-item--dot">
                          <div className="dot">
                            <RichText
                              tagName="div"
                              value={item.col_1 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_1', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>

                        <div className="table-item table-item--dot">
                          <div className="dot">
                            <RichText
                              tagName="div"
                              value={item.col_1_2 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_1_2', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>

                        <div className="table-item table-item--dot">
                          <div className="dot">
                            <RichText
                              tagName="div"
                              value={item.col_1_2 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_1_2', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="table-item table-item--fixed">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/product-difference/ico-difference-001.svg'}
                            alt="difference"
                          />
                          <div>
                            <RichText
                              tagName="div"
                              value={item.col_2 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_2', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>
                        <div className="table-item table-item--fixed">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/product-difference/ico-difference-001.svg'}
                            alt="difference"
                          />
                          <div>
                            <RichText
                              tagName="div"
                              value={item.col_2_1 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_2_1', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>
                        <div className="table-item table-item--fixed">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/product-difference/ico-difference-001.svg'}
                            alt="difference"
                          />
                          <div>
                            <RichText
                              tagName="div"
                              value={item.col_2_2 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_2_2', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit; 