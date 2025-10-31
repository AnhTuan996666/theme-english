import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, Button, TextControl } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { 
  SortableContainer, 
  SortableElement,
  sortableHandle 
} from 'react-sortable-hoc';

const defaultData = {
  title: "<strong>Differences of VietIS AI Integration</strong>",
  subtitle: "Traditional AI models often struggle with accuracy, security, and flexibility, making them unreliable for business-specific needs." +
    " <strong>VietIS AI Integration</strong> is built to address these gaps; delivering precise, secure, and fully adaptable AI solutions.",
  table_note: "<strong>Let's see key differences</strong>:",
};

const defaultItems = [
  {
    category: "<strong>Response Accuracy</strong>",
    row_1: "Generic, often inaccurate responses",
    row_2: "Context-aware, industry-specific insights"
  },
  {
    category: "<strong>Data Security</strong>",
    row_1: "High risk of data exposure",
    row_2: "Secure, private AI deployment"
  },
  {
    category: "<strong>Customization</strong>",
    row_1: "Limited to predefined models",
    row_2: "Fully customizable to business needs"
  },
  {
    category: "<strong>Scalability & Cost</strong>",
    row_1: "Expensive & complex AI integration",
    row_2: "Scalable, cost-effective AI solutions"
  },
  {
    category: "<strong>Brand Adaptation</strong>",
    row_1: "No alignment with brand voice or workflows",
    row_2: "Tailored to match business identity"
  },
  {
    category: "<strong>Integration</strong>",
    row_1: "Requires heavy modifications & maintenance",
    row_2: "Seamless integration with IT infrastructure"
  }
];

const defaultConfig = {
  row_1_title: "Traditional AI",
  row_2_title: "VietIS AI Customized GPT",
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
      row_1: '',
      row_2: ''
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
            label="Row 1 Label"
            value={config?.row_1_title || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, row_1_title: value } 
            })}
            placeholder="Enter row 1 label..."
          />
          <RichText
            tagName="p"
            label="Row 2 Label"
            value={config?.row_2_title || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, row_2_title: value } 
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

      <div className="block block-solution-different" style={blockData?.block || {}}>
        <div className="container">
          <div className="wrap">
            <div className="solution-different__header">
              <RichText
                tagName="div"
                className="solution-different__title"
                value={data.title || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, title: value } 
                })}
                placeholder="Enter title..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
              
              <RichText
                tagName="p"
                className="solution-different__subtitle"
                value={data.subtitle || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, subtitle: value } 
                })}
                placeholder="Enter subtitle..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />

              <RichText
                tagName="p"
                className="solution-different__note"
                value={data.table_note || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, table_note: value } 
                })}
                placeholder="Enter table note..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>

            <div className="solution-different__table">
              <table>
                <tbody>
                  <tr>
                    <td className="p-2"></td>
                    <th>
                      <div className="solution-different__table-label">
                        <RichText
                          tagName="span"
                          value={config?.row_1_title || ''}
                          onChange={(value) => setAttributes({ 
                            config: { ...config, row_1_title: value } 
                          })}
                          placeholder="Row 1 label..."
                        />
                      </div>
                    </th>
                    {items.map((item, index) => (
                      <td key={index}>
                        <div className="solution-different__table-item">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/solution/ico-different-001.svg'}
                            alt="solution-different"
                            className="solution-different__table-item-icon"
                          />
                          <RichText
                            tagName="div"
                            className="solution-different__table-item-title"
                            value={item.category || ''}
                            onChange={(value) => handleUpdateItem(index, 'category', value)}
                            placeholder="Enter category..."
                          />
                          <RichText
                            tagName="div"
                            className="solution-different__table-item-content"
                            value={item.row_1 || ''}
                            onChange={(value) => handleUpdateItem(index, 'row_1', value)}
                            placeholder="Enter description..."
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2"></td>
                    <th>
                      <div className="solution-different__table-label">
                        <RichText
                          tagName="span"
                          value={config?.row_2_title || ''}
                          onChange={(value) => setAttributes({ 
                            config: { ...config, row_2_title: value } 
                          })}
                          placeholder="Row 2 label..."
                        />
                      </div>
                    </th>
                    {items.map((item, index) => (
                      <td key={index}>
                        <div className="solution-different__table-item">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/solution/ico-different-002.svg'}
                            alt="solution-different"
                            className="solution-different__table-item-icon"
                          />
                          <RichText
                            tagName="div"
                            className="solution-different__table-item-title"
                            value={item.category || ''}
                            onChange={(value) => handleUpdateItem(index, 'category', value)}
                            placeholder="Enter category..."
                          />
                          <RichText
                            tagName="div"
                            className="solution-different__table-item-content"
                            value={item.row_2 || ''}
                            onChange={(value) => handleUpdateItem(index, 'row_2', value)}
                            placeholder="Enter description..."
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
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