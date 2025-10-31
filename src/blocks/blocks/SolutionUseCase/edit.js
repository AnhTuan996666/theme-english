import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, Button } from "@wordpress/components";
import { useEffect, useState, useRef } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ConfigBlock, processConfigBlock } from "../../components/config-block";
import {
  SliderSettings,
  SlideList,
  SlideContent,
  SwiperSlide,
  handleSlideSelect,
  handleMoveSlide,
  getSwiperConfig
} from './slide';
import './editor.scss';

const defaultData = {
  title: "Industry-Specific <br class='d-inline d-lg-none'/><strong>AI Use Cases</strong>",
  subtitle: "Different industries face unique challenges. With our AI Labo R&D tailors solutions to maximize impact across sectors."
};

const defaultItems = [
  {
    title: "<strong>Manufacturing & Supply Chain</strong>",
    image: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-usecase-001.png',
    position: 'right',
    contents: [
      "Predictive Maintenance – Reduce downtime by identifying equipment failures before they happen.",
      "Automated Quality Control – AI-powered visual inspections detect defects faster than manual checks.",
      "Supply Chain Optimization – AI-driven demand forecasting minimizes inventory waste and logistics delays."
    ]
  },
  {
    title: "<strong>Retail & E-Commerce</strong>",
    image: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-usecase-002.png',
    position: 'bottom',
    contents: [
      "AI-Powered Recommendation Systems – Boost sales by providing hyper-personalized product suggestions.",
      "Customer Sentiment Analysis – AI tracks customer feedback for data-driven marketing decisions.",
      "Automated Inventory Management – AI forecasts demand, reducing overstock and stockouts."
    ]
  },
  {
    title: "<strong>BFSI (Banking, Financial Services, and Insurance)</strong>",
    image: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-usecase-003.png',
    position: 'left',
    contents: [
      "Fraud Detection & Risk Management - AI algorithms flag suspicious transactions in real time.",
      "Personalized Financial Services - AI-driven chatbots provide customized investment advice.",
      "Loan & Credit Scoring - AI models analyze customer data to improve credit approval accuracy."
    ]
  },
  {
    title: "<strong>Healthcare & Pharmaceuticals</strong>",
    image: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-usecase-004.png',
    position: 'right',
    contents: [
      "AI-Assisted Diagnostics – Machine learning helps doctors detect diseases with greater accuracy.",
      "Drug Discovery & Development – AI accelerates R&D by identifying promising drug candidates.",
      "Patient Engagement Chatbots – AI-powered virtual assistants provide 24/7 healthcare support."
    ]
  },
  {
    title: "<strong>HR & Talent Management</strong>",
    image: variables.RESOURCE_HOST + '/assets/img/web/block/solution/labo/img-usecase-005.png',
    position: 'top',
    contents: [
      "AI-Powered Recruitment – AI filters resumes, matches candidates, and automates interview assessments.",
      "Employee Skill Development – AI recommends personalized learning paths to upskill employees.",
      "Workforce Analytics – AI-driven insights improve employee retention and productivity."
    ]
  },
];

const defaultConfig = {
  autoplay: {
    enabled: true,
    delay: 10000
  },
  loop: true
};

const Edit = ({ attributes, setAttributes }) => {
  const { data, items = [], config } = attributes;
  const [selectedSlide, setSelectedSlide] = useState(0);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!data?.title || !items?.length) {
      setAttributes({
        data: defaultData,
        items: defaultItems,
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Swiper) {
      // Kiểm tra Swiper instance hiện tại
      const currentLoop = swiperRef.current?.params?.loop;
      const currentAutoplayEnabled = swiperRef.current?.params?.autoplay?.enabled;
      const currentAutoplayDelay = swiperRef.current?.params?.autoplay?.delay;

      // Kiểm tra các giá trị mới
      const newLoop = config?.loop ?? defaultConfig.loop;
      const newAutoplayEnabled = config?.autoplay?.enabled ?? defaultConfig.autoplay.enabled;
      const newAutoplayDelay = config?.autoplay?.delay ?? defaultConfig.autoplay.delay;

      // Chỉ khởi tạo lại khi có thay đổi quan trọng
      if (!swiperRef.current || 
          currentLoop !== newLoop ||
          currentAutoplayEnabled !== newAutoplayEnabled ||
          currentAutoplayDelay !== newAutoplayDelay
      ) {
        if (swiperRef.current) {
          swiperRef.current.destroy();
        }
        swiperRef.current = new window.Swiper(
          ".solution-use-case-swiper",
          getSwiperConfig(config, defaultConfig, setSelectedSlide)
        );
      } else {
        // Cập nhật lại nội dung mà không khởi tạo lại Swiper
        swiperRef.current.update();
      }

      return () => {
        if (swiperRef.current) {
          swiperRef.current.destroy();
        }
      };
    }
  }, [items, config?.autoplay, config?.loop]);

  const blockData = processConfigBlock({config});

  return (
    <div {...useBlockProps()}>
      <InspectorControls>
        <SliderSettings 
          config={config} 
          defaultConfig={defaultConfig}
          setAttributes={setAttributes} 
        />

        <PanelBody title={__("Manage Slides", "vietis")} initialOpen={false}>
          <SlideList
            items={items}
            selectedSlide={selectedSlide}
            onSelect={(index) => handleSlideSelect(index, setSelectedSlide, swiperRef, config, defaultConfig)}
            onDelete={(index) => {
              const newItems = items.filter((_, i) => i !== index);
              setAttributes({ items: newItems });
              setSelectedSlide(Math.min(selectedSlide, newItems.length - 1));
            }}
            onMoveUp={(index) => handleMoveSlide(index, 'up', items, selectedSlide, setSelectedSlide, setAttributes, swiperRef, config, defaultConfig)}
            onMoveDown={(index) => handleMoveSlide(index, 'down', items, selectedSlide, setSelectedSlide, setAttributes, swiperRef, config, defaultConfig)}
          />
          <Button
            isPrimary
            onClick={() => {
              const newItems = [...items, {
                title: "Title",
                image: null,
                position: 'left',
                contents: ["Content 1", "Content 2", "Content 3"]
              }];
              setAttributes({ items: newItems });
              setSelectedSlide(newItems.length - 1);
            }}
            style={{ width: '100%', marginTop: '10px' }}
          >
            {__("Add New Slide", "vietis")}
          </Button>
        </PanelBody>

        {items[selectedSlide] && (
          <PanelBody title={__(`Active Slide Content`, "vietis")} initialOpen={true}>
            <SlideContent
              item={items[selectedSlide]}
              index={selectedSlide}
              items={items}
              setAttributes={setAttributes}
            />
          </PanelBody>
        )}

        <PanelBody title={__("Block configuration", "vietis")} initialOpen={false}>
          <ConfigBlock config={config || {}} setAttributes={setAttributes} name="config" />
        </PanelBody>
      </InspectorControls>

      <div className="block block-solution-use-case" style={blockData?.block || {}}>
        <div className="container">
          <div className="solution-use-case__header">
            <RichText
              tagName="div"
              className="solution-use-case__title"
              value={data?.title || ''}
              onChange={(value) => setAttributes({ data: { ...data, title: value } })}
              placeholder={__("Enter title...", "vietis")}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
            <RichText
              tagName="div"
              className="solution-use-case__subtitle"
              value={data?.subtitle || ''}
              onChange={(value) => setAttributes({ data: { ...data, subtitle: value } })}
              placeholder={__("Enter subtitle...", "vietis")}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
          </div>

          <div className="solution-use-case__slider">
            <div className="swiper solution-use-case-swiper">
              <div className="swiper-wrapper">
                {items.map((item, index) => (
                  <SwiperSlide
                    key={index}
                    item={item}
                    index={index}
                    items={items}
                    setAttributes={setAttributes}
                  />
                ))}
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit; 