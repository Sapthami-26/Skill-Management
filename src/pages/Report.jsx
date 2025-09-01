import React, { useState } from 'react';
import { ChevronDown, ExternalLink} from 'lucide-react';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import '../styles/Report.css';
import link from '../assets/link.svg';

const Report = () => {
  const [selectedRole, setSelectedRole] = useState('Product Manager');

  return (
    <div className="containerreport">
      {/* Header */}
      <div className="headerreport">
        <h2>Skill Management Details</h2>
        <button>
          <label className="w-4h-4mr-1" />
           <img src={link} className="link" />
          Click here for Proficiency Levels definition
        </button>
      </div>

    <div className="form-groupreport">
            <div className="form-rowreport">
              <span className="labelreport">Role</span>
            </div>
            <select className="select">
              <option>Product Manager</option>
            </select>
          </div>
       

      {/* Primary Skill Section */}
      <div className="sectionreport">
        <h4 className="sectionreport">Primary Skill (Max 1)</h4>
        <div className="cardreport">
          <div className="grid-5report">
            <div>
              <label className="label-small-report">Level 1</label>
              <div className="value-report">Digital Health</div>
            </div>
            <div>
              <label className="label-small-report">Level 2</label>
              <div className="value-report">Clinical Study</div>
            </div>
            <div>
              <label className="label-small-report">Level 3</label>
              <div className="value-report">Clinical Research Program</div>
            </div>
            <div>
              <label className="label-small-report">Proficiency</label>
              <div className="value-report">Expert</div>
            </div>
            <div>
              <label className="label-small-report">Experience Year</label>
              <div className="value-report">4+ to 6 years</div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Skill Section */}
      <div className="sectionreport">
        <h4 className="sectionreport">Secondary Skill (Max 1)</h4>
        <div className="cardreport">
          <div className="grid-5report">
            <div>
              <label className="label-small-report">Level 1</label>
              <div className="value-report">Software</div>
            </div>
            <div>
              <label className="label-small-report">Level 2</label>
              <div className="value-report">App & Service SW</div>
            </div>
            <div>
              <label className="label-small-report">Level 3</label>
              <div className="value-report">Consumer</div>
            </div>
            <div>
              <label className="label-small-report">Proficiency</label>
              <div className="value-report">Competent</div>
            </div>
            <div>
              <label className="label-small-report">Experience Year</label>
              <div className="value-report">3.2 years</div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Assignment Section */}
      <div className="sectionreport">
        <h4 className="sectionreport">Current Assignment (Max 3)</h4>
        <div className="cardreport">
          <div className="grid-5report">
            <div>
              <label className="label-small-report">Level 1</label>
              <div className="value-report">Software</div>
            </div>
            <div>
              <label className="label-small-report">Level 2</label>
              <div className="value-report">App & Service SW</div>
            </div>
            <div>
              <label className="label-small-report">Level 3</label>
              <div className="value-report">Device Driver</div>
            </div>
            <div>
              <label className="label-small-report">Activity Type</label>
              <div className="value-report">Coding</div>
            </div>
            <div>
              <label className="label-small-report">Experience Year</label>
              <div className="value-report">4.5 Years</div>
            </div>
          </div>
        </div>
      </div>

      {/* Programming Language Section */}
      <div className="sectionreport">
        <h4 className="sectionreport">Programming Language (Max 4)</h4>
        <div className="cardreport">
          <div className="grid-2report">
            <div>
              <label className="label-small-report">Level 1</label>
              <div className="value-report">C++</div>
            </div>
            <div>
              <label className="label-small-report">Experience Year</label>
              <div className="value-report">4.5 Years</div>
            </div>
          </div>
        </div>
      </div>

       {/* View Policies */}
      <div className="view-policies">
        <DescriptionOutlinedIcon className="policy-icon" />
        <a href="#" className="policy-link">
          View Policies
        </a>
      </div>
    </div>
  );
};

export default Report;
