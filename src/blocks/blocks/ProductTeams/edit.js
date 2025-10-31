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
  title: "How <strong>V-Collab Empowers Teams</strong>",
};

const defaultItems = [
  {
    category: "<strong>Remote & Hybrid Teams</strong>",
    col_1: "Communication gaps, scattered information, and unstructured workflows",
    col_2: "AI-powered virtual workspace with real-time updates, automated task tracking",
    col_3: "A global marketing team centralizes project briefs, auto-generates meeting summaries, and streamlines collaboration across time zones",
  },
  {
    category: "<strong>Large Enterprises & Corporations</strong>",
    col_1: "Knowledge bases, inefficient internal communication",
    col_2: "AI-assisted document retrieval, workflow automation, and seamless enterprise system integration",
    col_3: "A multinational company centralizes policies, optimizes discussions, and provides AI-curated insights for decision-making",
  },
  {
    category: "<strong>IT & Technology Teams</strong>",
    col_1: "Managing extensive documentation, troubleshooting logs",
    col_2: "AI-enhanced searchability, automated documentation, and collaborative coding tools",
    col_3: "A SaaS company retrieves troubleshooting guides instantly and streamlines DevOps collaboration",
  },
  {
    category: "<strong>HR & Employee Training</strong>",
    col_1: "Fragmented onboarding, inconsistent training resources",
    col_2: "AI-powered training modules, personalized learning paths, and progress tracking",
    col_3: "An HR team automates onboarding with AI-recommended learning materials and engagement tracking",
  },
  {
    category: "<strong>Fast-Growing Startups</strong>",
    col_1: "Rapid team scaling, knowledge loss, workflow misalignment",
    col_2: "Centralized knowledge hub, automated workflows, AI-powered insights",
    col_3: "A fintech startup streamlines team collaboration and knowledge management for rapid expansion",
  },
];


const defaultConfig = {
  teams_category: "Team Type", 
  col_1_title: "Challenges",
  col_2_title: "V-Collab Solution",
  col_3_title: "Use Case (From our clients)",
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
      col_2: '',
      col_3: ''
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
            label="teams Category"
            value={config?.teams_category || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, teams_category: value } 
            })}
            placeholder="Enter teams category..."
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
          <RichText
            tagName="p"
            label="Column 3 Label"
            value={config?.col_3_title || ''}
            onChange={(value) => setAttributes({ 
              config: { ...config, col_3_title: value } 
            })}
            placeholder="Enter row 3 label..."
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

      <div className="block block-product-teams" style={blockData?.block || {}}>
        <div className="container">
          <div className="wrap">
            <div className="teams__header">
              <RichText
                tagName="div"
                className="teams__title"
                value={data.title || ''}
                onChange={(value) => setAttributes({ 
                  data: { ...data, title: value } 
                })}
                placeholder="Enter title..."
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
            </div>

            <div className="teams__table">
              <table>
                <thead>
                  <tr>
                    <th>
                      <RichText
                        tagName="span"
                        value={config?.teams_category || ''}
                        onChange={(value) => setAttributes({ 
                          config: { ...config, teams_category: value } 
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
                    <th>
                      <RichText
                        tagName="span"
                        value={config?.col_3_title || ''}
                        onChange={(value) => setAttributes({ 
                          config: { ...config, col_3_title: value } 
                        })}
                        placeholder="Enter column 3 title..."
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
                            alt="teams"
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
                      <td>
                        <div className="table-item">
                          <div>
                            <RichText
                              tagName="div"
                              value={item.col_3 || ''}
                              onChange={(value) => handleUpdateItem(index, 'col_3', value)}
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