---
date: '2025-01-01'
title: 'EthosRisk'
tags: ['design', 'ux', 'wireframes', 'main']
slug: ethos-ux
featuredImage: ethos.jpg
author: James A. Hernandez
status: portfolio
showTOC: true
description: 'EthosRisk is an insurance risk management company providing investigative, medical management, and related services to insurance carriers and other organizations.'
---
import H2ThemeWrapper from 'wrappers/H2ThemeWrapper';
import BetterImageModal from 'components/BetterImageModal';
import SchedulerOverview from './scheduler-case-info.png';
import SchedulerWorkflow from './scheduler-assignments.png';
import SchedulerInteractions from './scheduler-resources.png';
import SchedulerCalendar from './scheduler-calendar.png';
import PrototypeCallout from 'components/PrototypeCallout';

EthosRisk is an insurance risk management company providing investigative, medical management, and related services to insurance carriers and other organizations.
<H2ThemeWrapper>Scheduler Redesign</H2ThemeWrapper>
<H2ThemeWrapper>Synopsis</H2ThemeWrapper>
As part of a broader enterprise software modernization initiative, EthosRisk needed to replace its legacy scheduling application with a modern, intuitive experience for coordinating investigative personnel and assignments.
The application needed to accommodate complex operational requirements, including resource availability, existing assignments, time off, qualifications, licensing, geographic proximity, and scheduling conflicts.
I led stakeholder discovery workshops to understand existing workflows, identify operational challenges, and establish requirements for the redesigned application. These findings were synthesized into documented design goals that guided the design process.
Through an iterative design process, concepts were presented to operational users and stakeholders for feedback, refinement, and approval. A functional React prototype was subsequently developed to demonstrate the redesigned experience, its business logic, and its interactions.
*The application shown below has been recreated for portfolio demonstration purposes using modified branding and fictional case data. The screenshots illustrate the redesigned workflows and user experience rather than the original production environment.*
<PrototypeCallout
eyebrow="INTERACTIVE PROTOTYPE"
heading="Experience the Scheduler"
description="Explore a functional implementation of the scheduling interface and its core workflows."
buttonText="Launch Prototype"
href="https://caseflow.jameshernandez.net"
supportingText="Opens in a new tab · Demonstration environment"
/>

<H2ThemeWrapper>Case Information</H2ThemeWrapper>
The Case Information screen serves as a centralized overview of the case, providing investigators, case managers, and other stakeholders with access to essential information. This includes subject details, client information, case objectives, injuries, and investigation instructions.
This shared context helps ensure that everyone involved in the investigation understands the case requirements before resources are assigned and scheduled.
<BetterImageModal 
imageUrlFromFolder={SchedulerOverview}
title="Case Information"
altInfo="Case Information screen displaying subject details, client information, case objectives, and investigation instructions."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<H2ThemeWrapper>Case Assignments</H2ThemeWrapper>
The Assignments screen provides a consolidated view of all resources assigned to a case, including their contact information and assignment dates.
An integrated Scheduler Preview provides an at-a-glance view of scheduled activities, allowing case managers to review existing commitments without navigating to the full scheduling application.
<BetterImageModal 
imageUrlFromFolder={SchedulerWorkflow}
title="Case Assignments"
altInfo="Case Assignments screen displaying assigned investigators and an integrated calendar preview."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<H2ThemeWrapper>Resource Selection and Scheduling</H2ThemeWrapper>
The Scheduler enables users to identify appropriate resources based on service requirements, licensing, geographic proximity, and other operational criteria.
Resource cards provide relevant decision-making information, including experience, ratings, utilization, and overtime risk. Selecting a resource updates the calendar to reflect their existing assignments and availability in the context of the current case.
A color-coded calendar helps users distinguish between case assignments, competing commitments, and periods of unavailability.
<BetterImageModal 
imageUrlFromFolder={SchedulerInteractions}
title="Resource Selection and Scheduling"
altInfo="Scheduler interface displaying resource search criteria, investigator selection cards, and a color-coded assignment calendar."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
<H2ThemeWrapper>Calendar and Resource Availability</H2ThemeWrapper>
The calendar consolidates critical scheduling information into a single visual experience, allowing users to quickly determine which resources have been allocated to the case, when they are committed to other cases, and when they are unavailable.
Color coding and clearly labeled events help case managers identify potential scheduling conflicts and make informed assignment decisions. Week, two-week, and month views accommodate both immediate scheduling needs and longer-term planning.
<BetterImageModal 
imageUrlFromFolder={SchedulerCalendar}
title="Calendar and Resource Availability"
altInfo="Monthly scheduling calendar displaying current case assignments, competing assignments, and resource unavailability using distinct colors."
initialSize="40rem"
frameStyles="p-3"
modalMaxWidth='900'
modalSize='xl'
border
/>
