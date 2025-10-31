import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, SelectControl, RangeControl, Button, __experimentalNumberControl as NumberControl } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import { setDefaultAttributes } from "../../helpers/functions";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ImageVideoSingle } from "../../components/image-video-upload";

const dataDefault = {
  title: 'How Kaiva <strong>solve problems</strong>?'
};

const powersDefault = [
  // tab 1
  {
    title: '<strong>Faster Hiring with AI-Led Interviews</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-001.svg',
    example: 'Instead of HR teams manually conducting multiple interview rounds, Kaiva automatically screens and evaluates candidates, allowing recruiters to focus only on the most promising applicants.',
    notGoods: {
      title: '<strong>Traditional Hiring</strong>',
      items: [
        'Manual hiring processes take weeks or months.',
        'HR teams spend too much time screening unqualified candidates.',
        'HR teams spend too much time screening unqualified candidates.'
      ]
    },
    goods: {
      title: '<strong>AI-powered Hiring</strong>',
      items: [
        'AI conducts structured, automated candidate interviews.',
        'Evaluates responses instantly using AI-powered analysis.',
        'Delivers unbiased and data-driven hiring recommendations.',
        'Reduces time-to-hire by up to 50%.'
      ]
    },
    width: 60,
    order: 2,
    medias: [
      {
        type: 'video',
        url: null,
        thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-video-thumbnail.png',
        width: 40,
        order: 1,
      }
    ]
  },
  // tab 2
  {
    title: '<strong>Personalized Learning for Every Employee</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-002.svg',
    example: "A new marketing executive needs different skills than an experienced IT engineer. Kaiva automatically curates a learning plan for each role, ensuring employees learn what's relevant to their career growth.",
    notGoods: {
      title: '<strong>Generic Training</strong>',
      items: [
        'Generic training programs don\'t cater to individual learning needs.',
        'Employees struggle to retain knowledge without personalized guidance.',
        'High costs associated with classroom-based training and workshops.'
      ]
    },
    goods: {
      title: '<strong>AI-Generated Training</strong>',
      items: [
        'AI tailors learning paths based on individual strengths and weaknesses.',
        'Adapts training content dynamically as employees progress.',
        'Supports self-paced and interactive learning for better retention.',
        'Increases employee engagement and skill development.'
      ]
    },
    width: 60,
    order: 2,
    medias: [
      {
        type: 'video',
        url: null,
        thumbnail: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-video-thumbnail.png',
        width: 40,
        order: 1,
      },
      {
        type: 'image',
        url: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-202.png',
        width: 100,
        order: 3,
      },
    ]
  },
  // tab 3
  {
    title: '<strong>Cost-Effective Recruitment & Training</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-003.svg',
    example: "Instead of spending thousands on recruitment agencies or expensive workshops, companies can use Kaiva's AI-driven assessments and training tools to cut costs while maintaining quality.",
    notGoods: {
      title: '<strong>Manual hiring costs</strong>',
      items: [
        'Hiring agencies and external training providers are expensive.',
        'Conducting in-person training sessions requires significant resources.',
        'High employee turnover leads to repeated recruitment and onboarding costs.'
      ]
    },
    goods: {
      title: '<strong>Kaiva-powered hiring costs</strong>',
      items: [
        'Reduces HR workload by automating initial screening and training.',
        'Lowers the cost of hiring by eliminating third-party fees.',
        'Cuts down expenses on classroom training and external consultants.',
        'Ensures long-term ROI by continuously improving employee skills.'
      ]
    },
    width: 60,
    order: 2,
    medias: [
      {
        type: 'image',
        url: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-301.png',
        width: 40,
        order: 1,
      },
    ]
  },
  // tab 4
  {
    title: '<strong>Data-Driven Decision Making</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-004.svg',
    example: 'One of Our Client is using Kaiva can track hiring success rates, employee engagement levels, and training effectiveness all in one dashboard => eliminating guesswork and making HR decisions smarter.',
    notGoods: {
      title: '<strong>Traditional Analysis</strong>',
      items: [
        'HR teams struggle to measure recruitment and training effectiveness.',
        'No clear insights on employee skill gaps and development progress.',
        'Subjective hiring and training decisions lead to inefficiencies.'
      ]
    },
    goods: {
      title: '<strong>AI-Powered Analysis</strong>',
      items: [
        'AI analyzes candidate interviews and training performance in real-time.',
        'Generates detailed reports on hiring success and employee learning progress.',
        'Provides data-backed insights to help HR teams make better decisions.',
        'Helps companies measure and optimize workforce performance.'
      ]
    },
    width: 60,
    order: 3,
    medias: [
      {
        type: 'image',
        url: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-401.png',
        width: 100,
        order: 1,
      },
      {
        type: 'image',
        url: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-402.png',
        width: 40,
        order: 2,
      },
    ]
  },
  // tab 5
  {
    title: '<strong>Scalable and Easy to Integrate</strong>',
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-005.svg',
    example: 'Our client is a fast-growing startup company, and they can integrate Kaiva into its existing recruitment and training processes without overhauling its HR systems => saving time and effort while scaling efficiently',
    notGoods: {
      title: '<strong>Traditional Tools</strong>',
      items: [
        'Many AI tools require complex setup and don\'t integrate with existing HR systems.',
        'Small businesses struggle to implement enterprise-level solutions.',
        'Companies need flexible tools that grow with their workforce.'
      ]
    },
    goods: {
      title: '<strong>AI-Powered Tools</strong>',
      icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-005.svg',
      items: [
        'AI analyzes candidate interviews and training performance in real-time.',
        'Cloud-based and scalable, making it suitable for businesses of all sizes.',
        'Simple setup and no need for extensive technical expertise.',
        'Supports multiple industries, from tech and finance to manufacturing and retail.'
      ]
    },
    width: 100,
    order: 2,
    medias: [
      {
        type: 'image',
        url: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/img-501.png',
        width: 100,
        order: 1,
      },
    ]
  }
];

const PowerTabItem = ({ power, index, setAttributes, attributes, onTabClick }) => {
  return (
    <li className="nav-item" role="presentation">
      <button
        className={`nav-link ${(index === 0) ? 'active' : ''}`}
        data-bs-toggle="tab"
        data-bs-target={`#kaiva-power-tab-${index}`}
        type="button"
        role="tab"
        onClick={() => onTabClick(index)}
      >
        {power.icon && <img src={power.icon} alt="power-icon" />}
        <RichText
          tagName="span"
          className="nav-link-text"
          value={power.title}
          onChange={(value) => {
            const newPowers = [...attributes.powers];
            newPowers[index].title = value;
            setAttributes({ powers: newPowers });
          }}
        />
      </button>
    </li>
  );
};

const ComparisonBlock = ({ title, items, icon, type, index, updateItems, setAttributes, attributes }) => {
  const isGood = type === 'good';

  const addNewItem = () => {
    const newPowers = [...attributes.powers];
    const itemsList = isGood ? newPowers[index].goods.items : newPowers[index].notGoods.items;
    itemsList.push('New item'); // Thêm item mới với text mặc định
    setAttributes({ powers: newPowers });
  };

  const removeItem = (itemIndex) => {
    const newPowers = [...attributes.powers];
    const itemsList = isGood ? newPowers[index].goods.items : newPowers[index].notGoods.items;
    itemsList.splice(itemIndex, 1);
    setAttributes({ powers: newPowers });
  };

  return (
    <div className={`${isGood ? 'good-block' : 'not-good-block'}`}>
      <div className="comparison-header">
        <span className="icon">
          <img src={icon} alt={isGood ? 'ai-powered' : 'traditional'} />
        </span>
        <RichText
          tagName="h4"
          value={title}
          onChange={(value) => {
            const newPowers = [...attributes.powers];
            newPowers[index][isGood ? 'goods' : 'notGoods'].title = value;
            setAttributes({ powers: newPowers });
          }}
        />
      </div>
      <div className="block-content">
        {items.map((item, itemIndex) => (
          <div className="item" key={itemIndex}>
            <span className="item-icon">
              <img 
                src={variables.RESOURCE_HOST + `/assets/img/web/block/product/kaiva/ico-${isGood ? 'happy' : 'donot'}.svg`}
                alt={isGood ? 'check' : 'minus'} 
              />
            </span>
            <RichText
              tagName="span"
              className="text"
              value={item}
              onChange={(value) => updateItems(index, itemIndex, value)}
            />
            <button 
              className="remove-item"
              onClick={() => removeItem(itemIndex)}
              aria-label={__("Remove item", "vietis")}
            >
              <span className="dashicons dashicons-no-alt"></span>
            </button>
          </div>
        ))}
        
        <button 
          className="add-item-button"
          onClick={addNewItem}
        >
          <span className="dashicons dashicons-plus-alt2"></span>
          {__("Add new item", "vietis")}
        </button>
      </div>
    </div>
  );
};

const ComparisonBlocks = ({ power, index, updateNotGoodItems, updateGoodItems, setAttributes, attributes }) => {
  return (
    <div className="comparison-blocks">
      <ComparisonBlock
        title={power.notGoods.title}
        items={power.notGoods.items}
        icon={variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-book.svg'}
        type="notGood"
        index={index}
        updateItems={updateNotGoodItems}
        setAttributes={setAttributes}
        attributes={attributes}
      />

      <div className="d-flex align-items-center">
        <div className="vs-label">{__("VS", "vietis")}</div>
      </div>

      <ComparisonBlock
        title={power.goods.title}
        items={power.goods.items}
        icon={variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-star.svg'}
        type="good"
        index={index}
        updateItems={updateGoodItems}
        setAttributes={setAttributes}
        attributes={attributes}
      />
    </div>
  );
};

const MediaItem = ({ media }) => {
  const { type, url, thumbnail } = media;
  
  if (!url && !thumbnail) {
    return (
      <div className="media-item">
        <div className="media-placeholder">
          <div className="placeholder-content">
            {__("No media selected", "vietis")}
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="media-item">
      {type === 'image' && (
        <img src={url} alt="" className="img-fluid" />
      )}
      {type === 'video' && (
        <div className="video-wrapper">
          <div className="video-preview">
            <img src={thumbnail || url} alt="video thumbnail" className="video-thumbnail" />
            {url && (
              <button 
                className="play-button"
                data-video-url={url}
              >
                <span className="play-icon"></span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const getColWidth = (width) => {
  return Math.round((width * 12) / 100);
};

const PowerTabContent = ({ power, index, setAttributes, attributes, updateNotGoodItems, updateGoodItems }) => {
  return (
    <div
      className={`tab-pane fade ${(index === 0) ? 'show active' : ''}`}
      id={`kaiva-power-tab-${index}`}
      role="tabpanel"
    >
      <div className="power-content">
        <h3 className="content-title">
          <RichText
            value={power.title}
            onChange={(value) => {
              const newPowers = [...attributes.powers];
              newPowers[index].title = value;
              setAttributes({ powers: newPowers });
            }}
          />
        </h3>

        <div className="row">
          {power.medias && power.medias.length > 0 && (
            power.medias.map((media, mediaIndex) => (
              <div key={mediaIndex} className={`col col-12 col-lg-${getColWidth(media.width)} order-${media.order}`}>
                <MediaItem media={media} />
              </div>
            ))
          )}
          <div className={`col col-12 col-lg-${getColWidth(power.width)} order-${power.order}`}>
            <ComparisonBlocks 
              power={power}
              index={index}
              updateNotGoodItems={updateNotGoodItems}
              updateGoodItems={updateGoodItems}
              setAttributes={setAttributes}
              attributes={attributes}
            />
          </div>
        </div>

        <div className="example">
          <div className="icon">
            <img src={variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-example.svg'} alt="example" />
          </div>
          <RichText
            tagName="div"
            value={power.example}
            onChange={(value) => {
              const newPowers = [...attributes.powers];
              newPowers[index].example = value;
              setAttributes({ powers: newPowers });
            }}
          />
        </div>
      </div>
    </div>
  );
};

const PowerSettings = ({ power, index, setAttributes, attributes }) => {
  const updatePowerSettings = (key, value) => {
    const newPowers = [...attributes.powers];
    newPowers[index][key] = value;
    setAttributes({ powers: newPowers });
  };

  const updateMediaSettings = (mediaIndex, key, value) => {
    const newPowers = [...attributes.powers];
    newPowers[index].medias[mediaIndex][key] = value;
    setAttributes({ powers: newPowers });
  };

  const handleMediaChange = (mediaIndex, media) => {
    if (!media?.id) return;
    const newPowers = [...attributes.powers];
    newPowers[index].medias[mediaIndex] = {
      ...newPowers[index].medias[mediaIndex],
      url: media.url,
      type: media.type === 'video' ? 'video' : 'image',
    };
    setAttributes({ powers: newPowers });
  };

  const handleThumbnailChange = (mediaIndex, media) => {
    if (!media?.id) return;
    const newPowers = [...attributes.powers];
    newPowers[index].medias[mediaIndex] = {
      ...newPowers[index].medias[mediaIndex],
      thumbnail: media.url,
    };
    setAttributes({ powers: newPowers });
  };

  const handleThumbnailDelete = (mediaIndex) => {
    const newPowers = [...attributes.powers];
    newPowers[index].medias[mediaIndex] = {
      ...newPowers[index].medias[mediaIndex],
      thumbnail: '',
    };
    setAttributes({ powers: newPowers });
  };

  const handleMediaDelete = (mediaIndex) => {
    const newPowers = [...attributes.powers];
    newPowers[index].medias[mediaIndex].url = '';
    setAttributes({ powers: newPowers });
  };

  const addNewMedia = () => {
    const newPowers = [...attributes.powers];
    newPowers[index].medias = [
      ...(newPowers[index].medias || []),
      {
        type: 'image',
        url: '',
        width: 50,
        order: newPowers[index].medias?.length + 1 || 1
      }
    ];
    setAttributes({ powers: newPowers });
  };

  const resetPowerSettings = () => {
    const newPowers = [...attributes.powers];
    newPowers[index] = powersDefault[index];
    setAttributes({ powers: newPowers });
  };

  const handleVideoChange = (mediaIndex, video) => {
    if (!video?.id) return;
    const newPowers = [...attributes.powers];
    newPowers[index].medias[mediaIndex] = {
      ...newPowers[index].medias[mediaIndex],
      url: video.url,
      type: 'video',
    };
    setAttributes({ powers: newPowers });
  };

  return (
    <PanelBody title={__("Power Settings", "vietis")} initialOpen={true}>      
      <div className="power-layout-settings">
        <h3>{__("Comparison Block Settings", "vietis")}</h3>
        <RangeControl
          label={__("Width (%)", "vietis")}
          value={power.width}
          onChange={(value) => updatePowerSettings('width', value)}
          min={20}
          max={100}
          step={10}
        />
        <NumberControl
          label={__("Display Order", "vietis")}
          value={power.order}
          onChange={(value) => updatePowerSettings('order', parseInt(value))}
          min={1}
          max={10}
        />
      </div>

      <div className="media-settings mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="mb-0">{__("Media Items Settings", "vietis")}</h3>
          <Button 
            isPrimary
            onClick={addNewMedia}
          >
            {__("Add Media", "vietis")}
          </Button>
        </div>

        {power.medias && power.medias.map((media, mediaIndex) => (
          <div key={mediaIndex} className="media-item-settings mb-3 p-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">{__("Media", "vietis")} #{mediaIndex + 1}</h4>
              <Button 
                isDestructive
                onClick={() => handleMediaDelete(mediaIndex)}
              >
                {__("Remove", "vietis")}
              </Button>
            </div>

            <div className="media-preview mb-3">
              <ImageVideoSingle
                value={media}
                allowedTypes={["image", "video"]}
                onChange={(newMedia) => handleMediaChange(mediaIndex, newMedia)}
                onDelete={() => handleMediaDelete(mediaIndex)}
              />
            </div>

            {media.type === 'video' && (
              <div className="video-settings">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h4>{__("Video Settings", "vietis")}</h4>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      const mediaUpload = new wp.media({
                        title: __('Select Video', 'vietis'),
                        button: {
                          text: __('Use this video', 'vietis'),
                        },
                        multiple: false,
                        library: {
                          type: 'video'
                        }
                      });

                      mediaUpload.on('select', () => {
                        const video = mediaUpload.state().get('selection').first().toJSON();
                        handleVideoChange(mediaIndex, video);
                      });

                      mediaUpload.open();
                    }}
                  >
                    {__("Change Video", "vietis")}
                  </Button>
                </div>

                <div className="thumbnail-settings">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h4 className="mb-0">{__("Video Thumbnail", "vietis")}</h4>
                    {media.thumbnail && (
                      <Button
                        isDestructive
                        variant="tertiary"
                        onClick={() => handleThumbnailDelete(mediaIndex)}
                      >
                        {__("Remove Thumbnail", "vietis")}
                      </Button>
                    )}
                  </div>
                  
                  {!media.thumbnail ? (
                    <div className="thumbnail-upload">
                      <Button
                        variant="secondary"
                        className="w-100"
                        onClick={() => {
                          const mediaUpload = new wp.media({
                            title: __('Select Thumbnail', 'vietis'),
                            button: {
                              text: __('Use this image', 'vietis'),
                            },
                            multiple: false,
                            library: {
                              type: 'image'
                            }
                          });

                          mediaUpload.on('select', () => {
                            const image = mediaUpload.state().get('selection').first().toJSON();
                            handleThumbnailChange(mediaIndex, image);
                          });

                          mediaUpload.open();
                        }}
                      >
                        {__("Select Thumbnail", "vietis")}
                      </Button>
                    </div>
                  ) : (
                    <div className="thumbnail-preview">
                      <img src={media.thumbnail} alt="" className="img-fluid" />
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mt-3">
              <RangeControl
                label={__("Width (%)", "vietis")}
                value={media.width}
                onChange={(value) => updateMediaSettings(mediaIndex, 'width', value)}
                min={20}
                max={100}
                step={10}
              />
              <NumberControl
                label={__("Display Order", "vietis")}
                value={media.order}
                onChange={(value) => updateMediaSettings(mediaIndex, 'order', parseInt(value))}
                min={1}
                max={10}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-end mb-3">
        <Button
          isDestructive
          variant="secondary"
          onClick={() => resetPowerSettings()}
        >
          {__("Reset", "vietis")}
        </Button>
      </div>
    </PanelBody>
  );
};

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  const updateNotGoodItems = (index, itemIndex, value) => {
    const newPowers = [...attributes.powers];
    newPowers[index].notGoods.items[itemIndex] = value;
    setAttributes({ powers: newPowers });
  };

  const updateGoodItems = (index, itemIndex, value) => {
    const newPowers = [...attributes.powers];
    newPowers[index].goods.items[itemIndex] = value;
    setAttributes({ powers: newPowers });
  };

  const handleTabClick = (index) => {
    setActiveTabIndex(index);
    const newPowers = attributes.powers.map((power, idx) => ({
      ...power,
    }));
    setAttributes({ powers: newPowers });
  };

  return (
    <Fragment>
      <InspectorControls>
        {/* Display settings of active power */}
        {attributes?.powers && attributes.powers[activeTabIndex] && (
          <PowerSettings
            power={attributes.powers[activeTabIndex]}
            index={activeTabIndex}
            setAttributes={setAttributes}
            attributes={attributes}
          />
        )}
        <PanelBody title={__("Block configuration", "vietis")} initialOpen={false}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>

      <div className="block block-kaiva-power" style={blockData?.block}>
        <div className="container">
          <div className="kaiva-power-label" data-aos="fade-up" data-aos-duration="400">
            {__('Kaiva\'s power', 'vietis')}
          </div>
          <RichText
            tagName="h2"
            className="block-title"
            data-aos="fade-up"
            data-aos-duration="400"
            value={attributes?.data?.title || ''}
            onChange={(value) => {
              setAttributes({ data: { ...attributes?.data, title: value } });
            }}
          />

          <div className="kaiva-power-tabs">
            <ul className="nav nav-tabs" role="tablist">
              {attributes?.powers?.map((power, index) => (
                <PowerTabItem
                  key={index}
                  power={power}
                  index={index}
                  setAttributes={setAttributes}
                  attributes={attributes}
                  onTabClick={handleTabClick}
                />
              ))}
            </ul>

            <div className="tab-content">
              {attributes?.powers?.map((power, index) => (
                <PowerTabContent
                  key={index}
                  power={power}
                  index={index}
                  setAttributes={setAttributes}
                  attributes={attributes}
                  updateNotGoodItems={updateNotGoodItems}
                  updateGoodItems={updateGoodItems}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    setDefaultAttributes({
      attributes,
      setAttributes,
      dataDefault: {
        data: dataDefault,
        powers: powersDefault,
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <FragmentBlock props={props} />
    </div>
  );
}