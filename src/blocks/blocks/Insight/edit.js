import { useBlockProps, RichText, InspectorControls } from "@wordpress/block-editor";
import { PanelBody, SelectControl, RangeControl, Dashicon, TextControl } from "@wordpress/components";
import { useState, useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { __ } from "@wordpress/i18n";

// Default data
const defaultData = {
  title: 'Insights',
  description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book"
};

const defaultConfig = {
  posts_per_page: 4,
  order_by: 'date',
  order: 'DESC',
  categories: [
    {
      slug: 'news-event',
      label: 'News & Event',
      post_type: 'post',
      tag_type: 'post_tag'
    },
    {
      slug: 'technologies',
      label: 'Technologies', 
      post_type: 'technologies',
      tag_type: 'tag-technology'
    }
  ]
};

// Component cho phần cấu hình trong sidebar
const InsightControls = ({ attributes, setAttributes }) => {
  const { config } = attributes;

  const updateCategoryLabel = (index, newLabel) => {
    const newCategories = [...(config.categories || [])];
    newCategories[index] = {
      ...newCategories[index],
      label: newLabel
    };

    setAttributes({
      config: {
        ...config,
        categories: newCategories
      }
    });
  };

  return (
    <InspectorControls>
      <PanelBody title={__("Post Settings", "vietis")} initialOpen={true}>
        <RangeControl
          label="Posts Per Page"
          value={config?.posts_per_page || 4}
          onChange={(value) => 
            setAttributes({
              config: {
                ...config,
                posts_per_page: value
              }
            })
          }
          min={1}
          max={12}
        />

        <SelectControl
          label="Order By"
          value={config?.order_by || 'date'}
          options={[
            { label: 'Date', value: 'date' },
            { label: 'Title', value: 'title' },
            { label: 'Menu Order', value: 'menu_order' },
          ]}
          onChange={(value) =>
            setAttributes({
              config: {
                ...config,
                order_by: value
              }
            })
          }
        />

        <SelectControl
          label="Order"
          value={config?.order || 'DESC'}
          options={[
            { label: 'Descending', value: 'DESC' },
            { label: 'Ascending', value: 'ASC' },
          ]}
          onChange={(value) =>
            setAttributes({
              config: {
                ...config,
                order: value
              }
            })
          }
        />

        <div className="category-settings">
          <h3>Tab Labels</h3>
          {config?.categories?.map((category, index) => (
            <TextControl
              key={index}
              label={`${category.slug} Label`}
              value={category.label}
              onChange={(value) => updateCategoryLabel(index, value)}
            />
          ))}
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

const FragmentBlock = ({ attributes, setAttributes }) => {
  const { data, config } = attributes;
  const [posts, setPosts] = useState({});
  const [postMedia, setPostMedia] = useState({});
  const [postTags, setPostTags] = useState({});

  const fetchPostMedia = async (mediaId) => {
    try {
      const media = await wp.apiFetch({
        path: `/wp/v2/media/${mediaId}`
      });
      return media.source_url;
    } catch {
      return null;
    }
  };

  const fetchPostTags = async (tagIds) => {
    if (!tagIds?.length) return [];
    try {
      return await wp.apiFetch({
        path: '/wp/v2/tags?include=' + tagIds.join(',')
      });
    } catch {
      return [];
    }
  };

  useEffect(() => {
    const fetchPosts = async () => {
      if (!config?.categories) return;

      const postsData = {};
      const mediaData = {};
      const tagsData = {};
      
      for (const category of config.categories) {
        const params = new URLSearchParams({
          per_page: config?.posts_per_page || defaultConfig.posts_per_page,
          orderby: config?.order_by || defaultConfig.order_by,
          order: (config?.order || defaultConfig.order).toLowerCase()
        });

        try {
          const endpoint = category.post_type === 'post' ? 'posts' : category.post_type;
          const posts = await wp.apiFetch({
            path: `/wp/v2/${endpoint}?${params}`
          });
          
          postsData[category.slug] = posts;

          // Fetch metadata cho posts
          await Promise.all(posts.map(async (post) => {
            if (post.featured_media) {
              mediaData[post.id] = await fetchPostMedia(post.featured_media);
            }
            if (post.tags?.length) {
              tagsData[post.id] = await fetchPostTags(post.tags);
            }
          }));
        } catch (error) {
          postsData[category.slug] = [];
        }
      }

      setPosts(postsData);
      setPostMedia(mediaData);
      setPostTags(tagsData);
    };

    fetchPosts();
  }, [
    config?.posts_per_page,
    config?.order_by,
    config?.order
  ]);

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  return (
    <div className="block block-insight" style={blockData?.block || {}}>
      <div className="container">
        <div className="wrap">
          <div className="row">
            <div className="col col-12 col-lg-5">
              <RichText
                tagName="h2"
                className="block-insight__title"
                value={data?.title}
                onChange={(value) => {
                  setAttributes({
                    data: {
                      ...data,
                      title: value
                    }
                  });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />
              
              <RichText
                tagName="p"
                className="block-insight__description"
                value={data?.description}
                onChange={(value) => {
                  setAttributes({
                    data: {
                      ...data,
                      description: value
                    }
                  });
                }}
                allowedFormats={ALLOWED_FORMATS_DEFAULT}
              />

              <div className="insight-tabs">
                <ul className="nav nav-tabs" id="insightTabs" role="tablist">
                  {config?.categories?.map((category, index) => (
                    <li key={index} className="nav-item" role="presentation">
                      <button 
                        className={`nav-link ${index === 0 ? 'active' : ''}`}
                        id={`${category.slug}-tab`}
                        data-bs-toggle="tab"
                        data-bs-target={`#${category.slug}-content`}
                        type="button"
                        role="tab"
                        aria-controls={`${category.slug}-content`}
                        aria-selected={index === 0 ? 'true' : 'false'}>
                        {category.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col col-12 col-lg-7">
              <div className="insight-tabs">
                <div className="tab-content">
                  {config?.categories?.map((category, index) => (
                    <div 
                      key={index}
                      className={`tab-pane fade ${index === 0 ? 'show active' : ''}`}
                      id={`${category.slug}-content`}
                      role="tabpanel"
                      aria-labelledby={`${category.slug}-tab`}>
                      <div className="row">
                        {(posts[category.slug] || []).map((post, itemIndex) => (
                          <div className="col-12 col-md-6" key={itemIndex}>
                            <div className="insight-item" data-aos="flip-left" data-aos-duration="400">
                              <div className="insight-item__image">
                                {postMedia[post.id] ? (
                                  <img src={postMedia[post.id]} alt={post.title.rendered} />
                                ) : (
                                  <div className="placeholder-image">
                                    <Dashicon icon="format-image" size={40} />
                                  </div>
                                )}
                              </div>
                              <div className="insight-item__meta">
                                <div className="post-tags">
                                  {(postTags[post.id] || []).map((tag, tagIndex) => (
                                    <span key={tagIndex} className="tag-item">
                                      {tag.name}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <h3 className="insight-item__title">
                                <span dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                              </h3>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    if (!attributes.data?.title || !attributes.config?.categories) {
      setAttributes({ 
        data: defaultData,
        config: defaultConfig 
      });
    }
  }, []);

  return (
    <div {...useBlockProps()}>
      <InsightControls attributes={attributes} setAttributes={setAttributes} />
      <FragmentBlock attributes={attributes} setAttributes={setAttributes} />
    </div>
  );
} 