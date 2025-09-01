import React, { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import '../styles/Approve.css';
import TranferWorkflow from '../assets/TransferWorkflow.svg';
import save from '../assets/save.svg';
import link from '../assets/link.svg';
const Approve = () => {
  const [selectedRole, setSelectedRole] = useState('Product Manager');

  return (
    <div className="containerapprove">
      {/* Header */}
      <div className="headerapprove">
        <h2>Skill Management Details</h2>
        <button>
          <div className="w-4h-4mr-1" />
          <img src={link} className="link" />
          Click here for Proficiency Levels definition
        </button>
      </div>

      {/* Role Dropdown */}
      <div className="form-groupapprove">
        <div className="form-rowapprove">
          <span className="labelapprove">Role</span>
        </div>
        <select className="select">
          <option>Product Manager</option>
        </select>
      </div>



      {/* Primary Skill Section */}
      <div className="sectionapprove">
        <h4 className="sectionapprove">Primary Skill (Max 1)</h4>
        <div className="cardapprove">
          <div className="grid-5approve">
            <div>
              <label className="label-small-approve">Level 1</label>
              <div className="value-approve">Digital Health</div>
            </div>
            <div>
              <label className="label-small-approve">Level 2</label>
              <div className="value-approve">Clinical Study</div>
            </div>
            <div>
              <label className="label-small-approve">Level 3</label>
              <div className="value-approve">Clinical Research Program</div>
            </div>
            <div>
              <label className="label-small-approve">Proficiency</label>
              <div className="value-approve">Expert</div>
            </div>
            <div>
              <label className="label-small-approve">Experience Year</label>
              <div className="value-approve">4+ to 6 years</div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Skill Section */}
      <div className="sectionapprove">
        <h4 className="sectionapprove">Secondary Skill (Max 1)</h4>
        <div className="cardapprove">
          <div className="grid-5approve">
            <div>
              <label className="label-small-approve">Level 1</label>
              <div className="value-approve">Software</div>
            </div>
            <div>
              <label className="label-small-approve">Level 2</label>
              <div className="value-approve">App & Service SW</div>
            </div>
            <div>
              <label className="label-small-approve">Level 3</label>
              <div className="value-approve">Consumer</div>
            </div>
            <div>
              <label className="label-small-approve">Proficiency</label>
              <div className="value-approve">Competent</div>
            </div>
            <div>
              <label className="label-small-approve">Experience Year</label>
              <div className="value-approve">3.2 years</div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Assignment Section */}
      <div className="sectionapprove">
        <h4 className="sectionapprove">Current Assignment(Max 3)</h4>
        <div className="cardapprove">
          <div className="grid-5approve">
            <div>
              <label className="label-small-approve">Level 1</label>
              <div className="value-approve">Software</div>
            </div>
            <div>
              <label className="label-small-approve">Level 2</label>
              <div className="value-report">App & Service SW</div>
            </div>
            <div>
              <label className="label-small-approve">Level 3</label>
              <div className="value-approve">Device Driver</div>
            </div>
            <div>
              <label className="label-small-approve">Activity Type</label>
              <div className="value-approve">Coding</div>
            </div>
            <div>
              <label className="label-small-approve">Experience Year</label>
              <div className="value-approve">4.5 Years</div>
            </div>
          </div>
        </div>
      </div>

      {/* Programming Language Section */}
      <div className="sectionapprove">
        <h4 className="sectionapprove">Programming Language (Max 4)</h4>
        <div className="cardapprove">
          <div className="grid-2approve">
            <div>
              <label className="label-small-approve">Level 1</label>
              <div className="value-approve">C++</div>
            </div>
            <div>
              <label className="label-small-approve">Experience Year</label>
              <div className="value-approve">4.5 Years</div>
            </div>
          </div>
        </div>
      </div>
      <button className="save-draft-btn">
        <label className="save-icon" />
        <img src={save} className="save" />
        Save as Draft
      </button>
      <div className="checkbox-container">
        <input type="checkbox" id="guidelines" className="checkbox-input" />
        <label htmlFor="guidelines" className="checkbox-label">
          I have read the guidelines and reviewed this content accordingly
        </label>
      </div>
    {/* Comment Box Section */}
<div className="comment-section">
  <label htmlFor="comment" className="comment-label">
    Comment (Max 500 Chars)
  </label>
  <textarea
    id="comment"
    className="comment-box"
    maxLength={500}
    placeholder="Enter your comments here..."
  ></textarea>
</div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="btn-reject">Reject</button>
        <button className="btn-approve">Approve</button>
      </div>
      {/* Transfer Workflow */}
      <div className="transfer-workflow">
        <img src={TranferWorkflow} alt="workflow" className="transfer-img" />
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

export default Approve;
