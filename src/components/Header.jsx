import React, { useState } from 'react';
import Typography from "@mui/material/Typography";
import '../styles/Header.css';
import ArrowBack from "@mui/icons-material/ArrowBack";
import AlarmOn from "@mui/icons-material/AlarmOn";
import Assignment from "@mui/icons-material/Assignment";
import { AppBar, Toolbar, IconButton, Container } from "@mui/material";
import Box from '@mui/material/Box';
import avatar from '../assets/avatar.svg';

import Requried from '../assets/Requried.svg';

import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";




export default function Header({ title }) {
  const [workflowState, setWorkflowState] = useState('-workflowState');
  const employee = {
    name: "Manoj Kandan M",
    genId: "25504878",
    email: "manoj.kandan@partner.samsung.com",
    designation: "Outsourcing",
    division: "Tech Strategy Team\\Smart Infra Group\\Information System & AI Tools",
    manager: "Ravindra S R (06786669)",
    avatar: "/avatar.png"
  };


  return (
    <Box className="header-container">
      <Typography variant="caption" className="breadcrumb">
        My Workspace &gt;Skill Management
      </Typography>

      <Box className="header-row">
        <Box display="flex" alignItems="center">
          <IconButton size="small">
            <ArrowBack />
          </IconButton>
          <div className='header-title'>
            Skill Management-{title || "Default Title"}  {/* Render passed title or a fallback */}
          </div>


        </Box>
        <AlarmOn className="clock-icon" />
      </Box>
      <Grid className="container" >
        <Grid container className="containerheader">
  {/* Employee Details */}
  <div className="employee-details">
    <div className="avatar-wrapper">
      <img src={avatar} className="avatar" />
      <span className="online-indicator"></span>
    </div>
    <div className="employee-info">
      <strong>{employee.name} • Gen ID: {employee.genId}</strong>
      <div className="employee-email" style={{ paddingTop: "10px" }}>
        {employee.email}
      </div>
    </div>
  </div>

  {/* Designation */}
  <Divider orientation="vertical" flexItem className="divider" />
  <div className="info-block">
    <Typography variant="body2" color="text.secondary">Designation</Typography>
    <Typography fontWeight="bold" style={{ paddingTop: "10px" }}>
      {employee.designation}
    </Typography>
  </div>

  {/* Division */}
  <Divider orientation="vertical" flexItem className="divider" />
  <div className="info-block">
    <Typography variant="body2" color="text.secondary">Division</Typography>
    <Typography fontWeight="bold" style={{ paddingTop: "10px" }}>
      {employee.division}
    </Typography>
  </div>

  {/* Manager */}
  <Divider orientation="vertical" flexItem className="divider" />
  <div className="info-block">
    <Typography variant="body2" color="text.secondary">Manager</Typography>
    <Typography fontWeight="bold" style={{ paddingTop: "10px" }}>
      {employee.manager}
    </Typography>
  </div>
</Grid>
</Grid>



    {/* Required Info Section */}
      <div className="required-info-section">
        <div className="requried-info-title">
          <div className="required-info-wrapper">
            <img src={Requried} className="Requriedheader" alt="required-icon" />
            <span className="required-info-text">Required Information</span>
          </div>
        </div>
        <div className="requried-info-content"></div>
</div>
      
 
    </Box>

  );
}