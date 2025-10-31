import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, Button, TextControl, ToggleControl } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { 
  SortableContainer, 
  SortableElement,
  sortableHandle 
} from 'react-sortable-hoc';

const defaultData = {
  title: "AI Private LLM vs. Public AI – <strong>What's the Difference?</strong>",
  txt: ""
};

const defaultItems = [
  {
    category: "<strong>DATA PRIVACY & SECURITY</strong>",
    col_1: "Data is sent to third-party servers, risking leaks & compliance issues.",
    col_2: "100% private, runs on your infrastructure.",
  },
  {
    category: "<strong>CUSTOMIZATION</strong>",
    col_1: "Limited customization; trained on general data, not business-specific.",
    col_2: "Fully customized AI, trained on your industry-specific data.",
  },
  {
    category: "<strong>COST EFFICIENCY</strong>",
    col_1: "Pay-per-use pricing, high API costs at scale.",
    col_2: "Fixed, predictable cost.",
  },
  {
    category: "<strong>REGULATORY COMPLIANCE</strong>",
    col_1: "May not meet GDPR/HIPAA/ISO standards.",
    col_2: "On-premise or private cloud deployment ensures full compliance.",
  },
  {
    category: "<strong>INTEGRATION WITH INTERNAL SYSTEMS</strong>",
    col_1: "Limited API access.",
    col_2: "Seamless integration with CRM, ERP, HR, and enterprise software.",
  },
  {
    category: "<strong>SCALABILITY</strong>",
    col_1: "Depends on external service providers.",
    col_2: "Fully scalable on your own terms.",
  },
];


const defaultConfig = {
  comparison_category: "Feature", 
  col_1_title: "Public LLM (GPT, Bard, etc.)",
  col_2_title: "AI Private LLM (By VietIS)",
  dual_highlight: false,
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
      col_2: ''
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
          <ToggleControl
            label={__('Dual Highlight', 'vietis')}
            checked={config?.dual_highlight || false}
            onChange={(value) => setAttributes({
              config: { ...config, dual_highlight: value }
            })}
          />
          <RichText
            tagName="p"
            label="Comparison Category"
            value={config?.comparison_category || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, comparison_category: value } 
            })}
            placeholder="Enter comparison category..."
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

      <div className="block block-comparison" style={blockData?.block || {}}>
        <div className="container">
          <div className="wrap">
            <div className="comparison__header">
              <RichText
                tagName="div"
                className="comparison__title"
                value={data.title || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, title: value } 
                })}
                placeholder="Enter title..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
              <RichText
                tagName="div"
                className="comparison__txt"
                value={data.txt || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, txt: value } 
                })}
                placeholder="Enter Text..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>
            <div className={`comparison__table ${config?.dual_highlight ? 'comparison__table--dual-highlight' : ''}`}>
              <table>
                <thead>
                  <tr>
                    <th>
                      <RichText
                        tagName="span"
                        value={config?.comparison_category || ''}
                        onChange={(value) => setAttributes({ 
                          config: { ...config, comparison_category: value } 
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
                        <div className="table-item">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/comparison/ico-comparison-001.svg'}
                            alt="comparison"
                          />
                          <div>
                            <RichText
                              tagName="div"
                              value={item.col_1 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_1', value)}
                              placeholder="Enter description..."
                            />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="table-item">
                          <img
                            src={variables.RESOURCE_HOST + '/assets/img/web/block/comparison/ico-comparison-002.svg'}
                            alt="comparison"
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
                      </td>
                    </tr>
                  ))}
                  <tr class="last-row">
                    <td class="p-2"></td>
                    <td class="p-2"></td>
                    <td class="p-2"></td>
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