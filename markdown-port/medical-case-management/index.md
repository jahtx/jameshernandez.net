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
import NotesPayable from './notes-payable-tab.png';
import CaseCaptures from './case-capture-tab.png';
import ProviderLookup from './provider-lookup-tab.png';
import AddProvider from './add-provider-modal.png';
import EntryModal from './entry-modal.png';

EthosRisk is an insurance risk management company providing investigative, medical management, and related services to insurance carriers and other organizations.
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
border
modalImageSize="xlargeImageModal"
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
modalImageSize="xlargeImageModal"
/>
<BetterImageModal 
imageUrlFromFolder={CaseCaptures}
title="Case Captures"
altInfo="Case Captures tab showing descriptive items such as referral instructions, representations, treatment plan, and CM recommendations, followed by medication and ICD-10 code tables."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<BetterImageModal 
imageUrlFromFolder={ProviderLookup}
title="Provider Lookup"
altInfo="Provider Lookup tab showing a table of providers on the case with specialty, address, phone number, and delete actions, plus an Add Providers button."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
modalImageSize="xlargeImageModal"
/>
<BetterImageModal 
imageUrlFromFolder={AddProvider}
title="Add Provider"
altInfo="Add Provider dialog over the Provider Lookup tab with provider name and specialty filters and a selectable table of providers."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
modalImageSize="xlargeImageModal"
/>

