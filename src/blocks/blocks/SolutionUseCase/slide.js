import { __ } from "@wordpress/i18n";
import { RichText, MediaUpload } from "@wordpress/block-editor";
import { PanelBody, Button } from "@wordpress/components";
import { useState, useEffect } from "@wordpress/element";

// Components
export const SlideItem = ({ value, index, selectedSlide, onSelect, onDelete, onMoveUp, onMoveDown, isFirst, isLast }) => (
  <div 
    className={`slide-item ${selectedSlide === index ? 'active' : ''}`}
    style={{
      padding: '10px',
      marginBottom: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      backgroundColor: selectedSlide === index ? '#f0f0f0' : 'transparent',
      cursor: 'pointer'
    }}
    onClick={() => onSelect(index)}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div className="slide-item-sort">
        <Button
          isSmall
          icon="arrow-up-alt2"
          onClick={(e) => {
            e.stopPropagation();
            onMoveUp(index);
          }}
          disabled={isFirst}
        />
        <Button
          isSmall
          icon="arrow-down-alt2"
          onClick={(e) => {
            e.stopPropagation();
            onMoveDown(index);
          }}
          disabled={isLast}
        />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ marginBottom: '5px' }}>
          {value.title ? (
            <div dangerouslySetInnerHTML={{ __html: value.title }} />
          ) : (
            <em>{__("Untitled Slide", "vietis")}</em>
          )}
        </div>
      </div>
      <div className="slide-item-actions">
        <Button
          isDestructive
          isSmall
          icon="trash"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(index);
          }}
        />
      </div>
    </div>
  </div>
);

export const SlideList = ({ items, selectedSlide, onSelect, onDelete, onMoveUp, onMoveDown }) => (
  <div className="slides-manager">
    {items.map((value, index) => (
      <SlideItem
        key={`item-${index}`}
        index={index}
        value={value}
        selectedSlide={selectedSlide}
        onSelect={onSelect}
        onDelete={onDelete}
        onMoveUp={onMoveUp}
        onMoveDown={onMoveDown}
        isFirst={index === 0}
        isLast={index === items.length - 1}
      />
    ))}
  </div>
);

export const SliderSettings = ({ config, defaultConfig, setAttributes }) => (
  <PanelBody title={__("Slider Settings", "vietis")} initialOpen={true}>
    <div className="form-group d-flex mt-2" style={{ marginBottom: '15px' }}>
      <label style={{ display: 'block', marginBottom: '5px' }}>
        {__("Loop Slides", "vietis")}
      </label>
      <input
        type="checkbox"
        className="ms-3 mt-1"
        checked={config?.loop ?? defaultConfig.loop}
        onChange={(e) => {
          setAttributes({
            config: {
              ...config,
              loop: e.target.checked
            }
          });
        }}
      />
    </div>
    <div className="form-group d-flex" style={{ marginBottom: '15px' }}>
      <label style={{ display: 'block', marginBottom: '5px' }}>
        {__("Auto Play", "vietis")}
      </label>
      <input
        type="checkbox"
        className="ms-3 mt-1"
        checked={config?.autoplay?.enabled ?? defaultConfig.autoplay.enabled}
        onChange={(e) => {
          setAttributes({
            config: {
              ...config,
              autoplay: { ...config?.autoplay, enabled: e.target.checked }
            }
          });
        }}
      />
    </div>

    {(config?.autoplay?.enabled ?? defaultConfig.autoplay.enabled) && (
      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          {__("Delay Time (milliseconds)", "vietis")}
        </label>
        <input
          type="number"
          min="1000"
          step="1000"
          value={config?.autoplay?.delay ?? defaultConfig.autoplay.delay}
          onChange={(e) => {
            setAttributes({
              config: {
                ...config,
                autoplay: {
                  ...(config?.autoplay || {}),
                  enabled: true,
                  delay: parseInt(e.target.value)
                }
              }
            });
          }}
          style={{ width: '100%' }}
        />
        <small style={{ color: '#666', marginTop: '4px', display: 'block' }}>
          {__("1000ms = 1 second", "vietis")}
        </small>
      </div>
    )}
  </PanelBody>
);

export const SlideContent = ({ item, index, items, setAttributes }) => {
  const [localTitle, setLocalTitle] = useState(item.title);
  
  useEffect(() => {
    setLocalTitle(item.title);
  }, [item, index]);

  return (
    <div className="slide-content-editor">
      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          {__("Content Position", "vietis")}
        </label>
        <select
          value={item.position || 'left'}
          onChange={(e) => {
            const newItems = [...items];
            newItems[index].position = e.target.value;
            setAttributes({ items: newItems });
          }}
          style={{ width: '100%' }}
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
          <option value="top">Top</option>
          <option value="bottom">Bottom</option>
        </select>
      </div>

      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          {__("Slide Title", "vietis")}
        </label>
        <RichText
          tagName="div"
          value={localTitle}
          onChange={setLocalTitle}
          onBlur={() => {
            if (localTitle !== item.title) {
              const newItems = [...items];
              newItems[index].title = localTitle;
              setAttributes({ items: newItems });
            }
          }}
          placeholder={__("Enter title...", "vietis")}
          style={{
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>

      <SlideContentItems 
        contents={item.contents}
        index={index}
        items={items}
        setAttributes={setAttributes}
      />
    </div>
  );
};

export const SlideContentItems = ({ contents, index, items, setAttributes }) => {
  const [localContents, setLocalContents] = useState(contents);
  
  useEffect(() => {
    setLocalContents(contents);
  }, [contents, index]);

  const updateContent = (contentIndex, newContent) => {
    const newLocalContents = [...localContents];
    newLocalContents[contentIndex] = newContent;
    setLocalContents(newLocalContents);
  };

  const saveContent = (contentIndex) => {
    if (localContents[contentIndex] !== contents[contentIndex]) {
      const newItems = [...items];
      newItems[index].contents[contentIndex] = localContents[contentIndex];
      setAttributes({ items: newItems });
    }
  };

  return (
    <div className="form-group">
      <label style={{ display: 'block', marginBottom: '10px' }}>
        {__("Content Items", "vietis")}
      </label>
      {localContents.map((content, contentIndex) => (
        <div key={contentIndex} style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <RichText
              tagName="div"
              value={content}
              onChange={(newContent) => updateContent(contentIndex, newContent)}
              onBlur={() => saveContent(contentIndex)}
              placeholder={__("Enter content...", "vietis")}
              style={{
                flex: 1,
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
            <Button
              isDestructive
              icon="trash"
              onClick={() => {
                const newItems = [...items];
                newItems[index].contents.splice(contentIndex, 1);
                setAttributes({ items: newItems });
                setLocalContents(newItems[index].contents);
              }}
            />
          </div>
        </div>
      ))}
      <Button
        isSecondary
        onClick={() => {
          const newItems = [...items];
          newItems[index].contents.push("");
          setAttributes({ items: newItems });
          setLocalContents([...localContents, ""]);
        }}
        style={{ width: '100%', marginTop: '10px' }}
      >
        {__("Add Content Item", "vietis")}
      </Button>
    </div>
  );
};

export const SwiperSlide = ({ item, index, items, setAttributes }) => (
  <div className={`swiper-slide slide-${item.position || 'left'}`}>
    <div 
      className={`slide-image ${!item.image ? 'slide-image--init' : ''}`}  
      style={{backgroundImage: `url('${item.image}')`}}
    >
      <MediaUpload
        onSelect={(media) => {
          const newItems = [...items];
          newItems[index].image = media.url;
          setAttributes({ items: newItems });
        }}
        render={({ open }) => (
          <Button
            onClick={open}
            className="btn-change-image"
            icon="format-image"
          >
            {__("Change Image", "vietis")}
          </Button>
        )}
      />
    </div>
    <div className="slide-content">
      <div className="content-inner">
        <RichText.Content
          tagName="div"
          className="title"
          value={item.title}
        />
        <div className="content-list">
          {Array.isArray(item.contents) && item.contents.map((content, contentIndex) => (
            <div className="content-item" key={contentIndex}>
              <div className="icon-bullet">
                <img 
                  src={`${variables.RESOURCE_HOST}/assets/img/web/block/solution/labo/ico-target.svg`} 
                  alt="ico-target" 
                />
              </div>
              <RichText.Content
                tagName="div"
                className="content-text"
                value={content}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Slide handling functions
export const handleSlideSelect = (index, setSelectedSlide, swiperRef, config, defaultConfig) => {
  setSelectedSlide(index);
  if (swiperRef.current) {
    if (config?.loop ?? defaultConfig.loop) {
      swiperRef.current.slideToLoop(index);
    } else {
      swiperRef.current.slideTo(index);
    }
  }
};

export const handleMoveSlide = (index, direction, items, selectedSlide, setSelectedSlide, setAttributes, swiperRef, config, defaultConfig) => {
  const newIndex = direction === 'up' ? index - 1 : index + 1;
  
  if ((direction === 'up' && index > 0) || (direction === 'down' && index < items.length - 1)) {
    const newItems = [...items];
    [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
    setAttributes({ items: newItems });
    
    if (selectedSlide === index) {
      setSelectedSlide(newIndex);
      if (swiperRef.current) {
        if (config?.loop ?? defaultConfig.loop) {
          swiperRef.current.slideToLoop(newIndex);
        } else {
          swiperRef.current.slideTo(newIndex);
        }
      }
    } else if (selectedSlide === newIndex) {
      setSelectedSlide(index);
      if (swiperRef.current) {
        if (config?.loop ?? defaultConfig.loop) {
          swiperRef.current.slideToLoop(index);
        } else {
          swiperRef.current.slideTo(index);
        }
      }
    }
  }
};

// Swiper initialization config
export const getSwiperConfig = (config, defaultConfig, setSelectedSlide) => ({
  slidesPerView: 1,
  spaceBetween: 0,
  speed: 1000,
  loop: false,
  centeredSlides: true,
  breakpoints: {
    992: {
      slidesPerView: 1,
      spaceBetween: 30,
      effect: "slide",
      width: 900
    },
    1200: {
      slidesPerView: 1.2,
      spaceBetween: 30,
      effect: "slide",
    }
  },
  watchSlidesProgress: true,
  preventInteractionOnTransition: true,
  autoplay: {
    enabled: false,
    delay: config?.autoplay?.delay ?? defaultConfig.autoplay.delay,
    disableOnInteraction: false,
    pauseOnMouseEnter: true
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  on: {
    slideChange: function() {
      if (config?.loop ?? defaultConfig.loop) {
        setSelectedSlide(this.realIndex);
      } else {
        setSelectedSlide(this.activeIndex);
      }
    }
  }
}); 