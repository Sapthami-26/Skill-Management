import React, { useState } from 'react';
import '../styles/EmployeeSubmission.css';

import ViewIcon from "../assets/viewpolice.svg";
import LinkIcon from "../assets/link.svg";
import DeleteIcon from "../assets/delete.svg";

const EmployeeSubmission = () => {
  const [comment, setComment] = useState('');


  return (
    <div className="app-container">
      <div className="form-container">

        {/* Skill Management Details */}
        <div className="section">
          <div className="section-header">
            <h3 className="section-title">Skill Management Details</h3>
            <div className="link">
              <img src={LinkIcon} alt="Link" /> Click here for Proficiency Levels definition
            </div>
          </div>

          <div className="form-group">
            <div className="form-row">
              <span className="sub-title">Role</span>
            </div>
            <select className="select">
              <option>Product Manager</option>
            </select>
          </div>
        </div>

        {/* Primary Skill */}
        <div className="section">
          <h4 className="sub-title">Primary Skill (Max 1)</h4>
          <table className="table">
            <thead>
              <tr>
                <th><tt>Level 1</tt></th>
                <th><tt>Level 2</tt></th>
                <th><tt>Level 3</tt></th>
                <th><tt>Proficiency</tt></th>
                <th><tt>Experience Year</tt></th>
                <th className="action-col">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Digital Health</td>
                <td>Clinical Study</td>
                <td>Clinical Research Program</td>
                <td>Expert</td>
                <td>4+ to 8 years</td>
                <td className="center">
                  <button className="delete-btn"><img src={DeleteIcon} alt="delete" /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Secondary Skill */}
        <div className="section">
          <div className="section-header">
            <h4 className="sub-title">Secondary Skill (Max 1)</h4>
            <button className="add-btn"></button>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th><tt>Level 1</tt></th>
                <th><tt>Level 2</tt></th>
                <th><tt>Level 3</tt></th>
                <th><tt>Proficiency</tt></th>
                <th><tt>Experience Year</tt></th>
                <th className="action-col">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Software</td>
                <td>App & Service SW</td>
                <td>Consumer</td>
                <td>Competent</td>
                <td>3.2 years</td>
                <td className="center">
                  <button className="delete-btn"><img src={DeleteIcon} alt="delete" /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Current Assignment */}
        <div className="section">
          <div className="section-header">
            <h4 className="sub-title">Current Assignment (Max 3)</h4>
            <button className="add-btn"></button>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th><tt>Level 1</tt></th>
                <th><tt>Level 2</tt></th>
                <th><tt>Level 3</tt></th>
                <th><tt>Activity Type</tt></th>
                <th><tt>Experience Year</tt></th>
                <th className="action-col">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Software</td>
                <td>App & Service SW</td>
                <td>Device Driver</td>
                <td>Coding</td>
                <td>4.5 Years</td>
                <td className="center">
                  <button className="delete-btn"><img src={DeleteIcon} alt="delete" /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Programming Language */}
        <div className="section">
          <div className="section-header">
            <h4 className="sub-title">Programming Language (Max 4)</h4>
            <button className="add-btn"></button>
          </div>

          <div className="form-flex">
            <div className="form-col">
              <label className="form-label">Select Programming Language</label>
              <select className="select">
                <option>C++</option>
                <option>Java</option>
                <option>Python</option>
              </select>
            </div>

            <div className="form-col">
              <label className="form-label">Experience Years</label>
              <select className="select">
                <option>0 to 2 Years</option>
                <option>2+ to 4 Years</option>
                <option>4+ to 6 Years</option>
                <option>6+ Years</option>
              </select>
            </div>

            <div className="form-col" style={{ alignSelf: 'flex-end' }}>
              <button className="add-btn"></button>
            </div>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th><tt>Level 1</tt></th>
                <th><tt>Experience Year</tt></th>
                <th className="action-col">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>C++</td>
                <td>4+ to 8 Years</td>
                <td className="center">
                  <button className="delete-btn"><img src={DeleteIcon} alt="delete" /></button>
                </td>
              </tr>
            </tbody>
          </table>

        </div>

        {/* Save Section */}
        <div className="section save-section">
          <button className="save-btn"></button>
        </div>

        {/* Comment Box Section */}
        <div className="comment-section1">
          <label htmlFor="comment" className="comment-label">
            Comment (Max 500 Chars)
          </label>
          <textarea
            id="comment1"
            className="comment-box1"
            maxLength={500}
            placeholder="Enter your comments here..."
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="section submit-section">
          <button className="submit-btn"></button>
        </div>

        {/* Footer */}
        <div className="footer">
          <div className="footer-link">
            <span><img src={ViewIcon} alt="View" /></span> View Policies
          </div>
        </div>

      </div>
    </div>
  );
};

export default EmployeeSubmission;