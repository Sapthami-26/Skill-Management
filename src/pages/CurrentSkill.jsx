import React, { useState } from 'react';
import { ChevronDown} from 'lucide-react';
import '../styles/CurrentSkill.css';
import SplitIcon from '../assets/SplitLayout.svg';
const CurrentSkill = () => {
  const [dropdowns, setDropdowns] = useState({
    level1: false,
    level2: false,
    level3: false,
    proficiency: false,
    experience: false
  });

  const toggleDropdown = (dropdown) => {
    setDropdowns(prev => ({
      ...prev,
      [dropdown]: !prev[dropdown]
    }));
  };

  const CustomDropdown = ({ label, value, options, dropdownKey }) => (
    <div className="dropdown-container">
      <label className="dropdown-label">
        {label}
      </label>
      <div className="dropdown-relative">
        <button
          onClick={() => toggleDropdown(dropdownKey)}
          className={`dropdown-button ${dropdowns[dropdownKey] ? 'dropdown-open' : ''}`}
        >
          <span className="dropdown-text">{value}</span>
          <ChevronDown className={`dropdown-chevron ${dropdowns[dropdownKey] ? 'chevron-rotate' : ''}`} />
        </button>
        
        {dropdowns[dropdownKey] && (
          <div className="dropdown-menu">
            {options?.map((option, index) => (
              <button
                key={index}
                onClick={() => {
                  setDropdowns(prev => ({ ...prev, [dropdownKey]: false }));
                }}
                className="dropdown-option"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="main-container">
      {/* Main Content Area */}
      <div className="content-wrapper">
        {/* Left Section - Main Content */}
        <div className="left-section">
          {/* Header */}
          <div className="header">
            <h1 className="header-titlecurrent">Select Current Assignment Skill</h1>
            <button className="close-button">
              
            </button>
          </div>

          {/* Level Dropdowns */}
          <div className="level-dropdowns">
            <CustomDropdown
              label="Level 1"
              value="Digital Health"
              options={['Digital Health', 'Healthcare Technology', 'Medical Innovation']}
              dropdownKey="level1"
            />
            <CustomDropdown
              label="Level 2"
              value="Clinical Study"
              options={['Clinical Study', 'Data Analysis', 'Patient Research']}
              dropdownKey="level2"
            />
            <CustomDropdown
              label="Level 3"
              value="Clinical Research Program"
              options={['Clinical Research Program', 'Trial Management', 'Research Analytics']}
              dropdownKey="level3"
            />
          </div>

          {/* Table */}
          <div className="table-container">
            {/* Table Header */}
            <div className="table-header">
              <div className="table-header-cell level1">Level 1</div>
              <div className="table-header-cell level2">Level 2</div>
              <div className="table-header-cell level3">Level 3</div>
              <div className="table-header-cell description">Description</div>
            </div>
            
            {/* Table Body */}
            <div className="table-body">
              <div className="table-body-cell level1-body">Digital Health</div>
              <div className="table-body-cell level2-body">Clinical Study</div>
              <div className="table-body-cell level3-body">Clinical Research Program</div>
              <div className="table-body-cell description-body">
                Scientific hypothesis and experiment rationale design- Randomized controlled trial 
                design to research the cause-effect relationship between the outcomes and 
                interventions- Systematic review of the studies and products within both academia and 
                industry relevant to the hypothesis- Conducting comprehensive wide-reach studies by 
                relying on high penetration of Samsung mobile devices- Established infrastructure for 
                human subject management- Cohort and case-control study design and analysis
              </div>
            </div>
          </div>

          {/* Selected Skill Display */}
          <div className="selected-skill">
            <p className="selected-skill-text">
              <span className="selected-skill-label">Selected Skill - </span>
              Digital Health &gt; Clinical study &gt; Clinical research program
            </p>
          </div>

          {/* Bottom Section */}
          <div className="bottom-section">
            <div className="bottom-dropdowns">
              
              <CustomDropdown
                label="Years of Experience"
                value="4+ to 6 Years"
                
                dropdownKey="experience"
              />
              <CustomDropdown
                label="Active Type"
                value="Select"
                
                dropdownKey="activeType"
              />
              <CustomDropdown
                label="Complexity"
                value="Select"
                
                dropdownKey="complexity"
              />
            </div>
            <div className="save-button-container">
              <button className="save-button">
                
              </button>
            </div>
          </div>
        </div>

        {/* Right Section - Vertical Divider */}
        <div className="vertical-divider">
          <img src={SplitIcon} alt="Split"/>
          </div>
      </div>
    </div>
  );
};

export default CurrentSkill;