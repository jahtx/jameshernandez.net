---
date: '2025-01-02'
title: 'Medical Case Management'
tags: ['design', 'ux', 'wireframes']
slug: medical-case-management
featuredImage: featured.jpg
author: James A. Hernandez
status: portfolio
showTOC: true
description: 'Redesign of the EthosRisk Medical Case Management application, which supports the coordination and administration of medical cases within the insurance claims process.'
---
import H2ThemeWrapper from 'wrappers/H2ThemeWrapper';
import BetterImageModal from 'components/BetterImageModal';
import NotesPayable from './notes-payable-tab.jpg';
import CaseCaptures from './case-capture-tab.jpg';
import LettersReports from './letters-reports-tab.jpg';
import EntryModal from './entry-modal.jpg';

EthosRisk is an insurance risk management company providing investigative, medical management, and related services to insurance carriers and other organizations.
<H2ThemeWrapper>Medical Case Management</H2ThemeWrapper>
<H2ThemeWrapper>Program Overview</H2ThemeWrapper>
As part of a broader enterprise modernization initiative at EthosRisk, I contributed to the redesign of applications supporting insurance investigations and medical management. The initiative focused on improving usability, modernizing legacy interfaces, establishing consistent design patterns and supporting the transition to a modern React architecture.
<H2ThemeWrapper>Application Overview</H2ThemeWrapper>
The Medical Case Management application supports the coordination and administration of medical cases within the insurance claims process. The redesign focused on organizing complex case information, improving navigation, streamlining workflows and establishing a more consistent user experience.
The project involved stakeholder research, workflow analysis, information architecture and interface design.
<H2ThemeWrapper>Selected Designs</H2ThemeWrapper>
<BetterImageModal 
imageUrlFromFolder={NotesPayable}
title="Notes/Payable"
altInfo="Notes/Payable tab of the Medical Case Management application showing a sortable, filterable table of case activity entries with labor, miles, and expense columns, plus Add Entry and Grid Actions buttons."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<BetterImageModal 
imageUrlFromFolder={CaseCaptures}
title="Case Captures"
altInfo="Case Captures tab showing descriptive items such as referral instructions, diagnosis, and treatment plan, followed by editable medication and ICD-10 code tables."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<BetterImageModal 
imageUrlFromFolder={LettersReports}
title="Letters/Reports"
altInfo="Letters/Reports tab showing tables of generated letters and generated reports with buttons to create new ones."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<BetterImageModal 
imageUrlFromFolder={EntryModal}
title="Edit Entry"
altInfo="Edit Entry dialog over the Notes/Payable tab with fields for activity, date, note, labor, miles, and itemized other expenses."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
