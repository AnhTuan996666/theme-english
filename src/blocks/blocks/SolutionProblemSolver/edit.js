import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody, Button } from "@wordpress/components";
import { useEffect } from "@wordpress/element";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";

const defaultData = {
  title: "<strong>The Challenges of Businesses - How to solve?</strong>",
  description: "Today's businesses are under pressure to adapt many challenges, but let's see how AI Labo R&D\ncompletely solve with custom AI-Powered solutions.",
};

const defaultItems = [
  {
    problem: "<strong>Data Overload & Poor Decision-Making</strong>",
    problemDesc: "Companies struggle to extract meaningful insights from vast amounts of data.",
    solution: "<strong>Data-Driven Decision Making</strong>",
    solutionDesc: "AI-powered analytics transform raw data into actionable insights."
  },
  {
    problem: "<strong>Inefficient Operations & High Costs</strong>",
    problemDesc: "Repetitive tasks and slow processes limit scalability and agility.",
    solution: "<strong>Automation & Efficiency</strong>",
    solutionDesc: "AI eliminates repetitive tasks, reducing costs and boosting productivity."
  },
  {
    problem: "<strong>Talent Shortage & Employee Burnout</strong>",
    problemDesc: "Businesses lack skilled talent to manage growing workloads, leading to inefficiencies.",
    solution: "<strong>AI-Augmented Workforce</strong>",
    solutionDesc: "AI assists employees, reducing burnout and enhancing innovation."
  },
  {
    problem: "<strong>Customer Expectations Are Evolving</strong>",
    problemDesc: "Modern customers demand faster, more personalized interactions.",
    solution: "<strong>Personalized Customer Engagement</strong>",
    solutionDesc: "AI-driven chatbots and recommendation engines improve customer satisfaction."
  }
];

const Control = function ({ attributes, setAttributes }) {
  return (
    <InspectorControls>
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


const Edit = ({ attributes, setAttributes }) => {
  const { data, items, config } = attributes;

  useEffect(() => {
    if (!data?.title || !items?.length) {
      setAttributes({
        data: defaultData,
        items: defaultItems,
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

  const blockData = processConfigBlock({config});

  return (
    <div {...useBlockProps()}>
      <Control attributes={attributes} setAttributes={setAttributes} />
      <div className="block block-solution-problem-solver" style={blockData?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="solution-problem-solver__header text-center">
          <RichText
            tagName="div"
            className="solution-problem-solver__title"
            value={data?.title || ''}
            onChange={(value) => 
              setAttributes({ 
                data: { ...data, title: value } 
              })
            }
            placeholder={__("Enter title...", "vietis")}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />
          
          <RichText
            tagName="div"
            className="solution-problem-solver__description"
            value={data?.description || ''}
            onChange={(value) => 
              setAttributes({ 
                data: { ...data, description: value } 
              })
            }
            placeholder={__("Enter description...", "vietis")}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />
        </div>

        <div className="solution-problem-solver__content">
          {items.map((item, index) => (
            <div className="problem-solution-row" key={index}>
              <div className="problem-side">
                <div className="icon">
                  <img 
                    src={variables.RESOURCE_HOST + '/assets/img/web/block/solution/ico-problem.svg'}
                    alt="icon problem"
                  />
                </div>
                <div className="content">
                  <RichText
                    tagName="div"
                    className="title"
                    value={item.problem}
                    onChange={(value) => handleUpdateItem(index, 'problem', value)}
                    placeholder={__("Enter problem...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                  <RichText
                    tagName="div"
                    className="description"
                    value={item.problemDesc}
                    onChange={(value) => handleUpdateItem(index, 'problemDesc', value)}
                    placeholder={__("Enter problem description...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                </div>
              </div>

              <div className="solution-side">
                <div className="icon">
                  <img 
                    src={variables.RESOURCE_HOST + '/assets/img/web/block/solution/ico-solution.svg'}
                    alt="icon solution"
                  />
                </div>
                <div className="content">
                  <RichText
                    tagName="div"
                    className="title"
                    value={item.solution}
                    onChange={(value) => handleUpdateItem(index, 'solution', value)}
                    placeholder={__("Enter solution...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                  <RichText
                    tagName="div"
                    className="description"
                    value={item.solutionDesc}
                    onChange={(value) => handleUpdateItem(index, 'solutionDesc', value)}
                    placeholder={__("Enter solution description...", "vietis")}
                    allowedFormats={ALLOWED_FORMATS_DEFAULT}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};

export default Edit; 