**SAP Engagement Cloud for Suite**

**Product Definition - Engagement Services Foundation**

Version 1.0

**Authored By:** Lisa Hill, Patrick Voelker

**December 9, 2025**

**\**

**Contents**

[**Executive Summary** [4](#executive-summary)](#executive-summary)

[**Terminology** [5](#terminology)](#terminology)

[**Introduction** [6](#introduction)](#introduction)

[**Stakeholders and Users**
[10](#stakeholders-and-users)](#stakeholders-and-users)

[**Success Measurement and Reporting**
[11](#success-measurement-and-reporting)](#success-measurement-and-reporting)

[Utilization [11](#utilization)](#utilization)

[Revenue [11](#revenue)](#revenue)

[Customer Success Measurement
[11](#customer-success-measurement)](#customer-success-measurement)

[**Product Definition** [12](#product-definition)](#product-definition)

[Customer Data Onboarding
[12](#customer-data-onboarding)](#customer-data-onboarding)

[Engagement Service "Control Center"
[12](#engagement-service-control-center)](#engagement-service-control-center)

[SAP Product Level Engagement Services
[13](#sap-product-level-engagement-services)](#sap-product-level-engagement-services)

[Engagement 360 (Profiles and Insights)
[14](#engagement-360-profiles-and-insights)](#engagement-360-profiles-and-insights)

[Engagement Agent [15](#engagement-agent)](#engagement-agent)

[**Engagement Services Process Flow**
[15](#engagement-services-process-flow)](#engagement-services-process-flow)

[**Engagement Cloud Requirements**
[17](#engagement-cloud-requirements)](#engagement-cloud-requirements)

[[Usage of AI]{.mark}
[18](#usage-of-ai-in-progress)](#usage-of-ai-in-progress)

[The usage of AI will need to be addressed throughout and will be
documented here. [18](#_Toc217031741)](#_Toc217031741)

[***AI Considerations*** [18](#_Toc217031742)](#_Toc217031742)

[Content Creation: [18](#_Toc217031743)](#_Toc217031743)

[• Copy Template [18](#_Toc217031744)](#_Toc217031744)

[• Messaging [18](#_Toc217031745)](#_Toc217031745)

[• Branding of Templates [18](#_Toc217031746)](#_Toc217031746)

[**Use Cases** [19](#use-cases)](#use-cases)

[Engagement Service Activation and Configuration Use Cases
[19](#engagement-service-activation-and-configuration-use-cases)](#engagement-service-activation-and-configuration-use-cases)

[Business User Utilization of Engagement Services
[20](#business-user-utilization-of-engagement-services)](#business-user-utilization-of-engagement-services)

[Business User Updates and Insights
[21](#business-user-updates-and-insights)](#business-user-updates-and-insights)

[**Use Case Prioritization for MVP and Release to Customer**
[23](#use-case-prioritization-for-mvp-and-release-to-customer)](#use-case-prioritization-for-mvp-and-release-to-customer)

[**MVP Scope** [24](#mvp-scope)](#mvp-scope)

[**Requirements** [25](#requirements)](#requirements)

[Overview [25](#overview)](#overview)

[Functional Requirements for Control Center (CC)
[26](#functional-requirements-for-control-center-cc)](#functional-requirements-for-control-center-cc)

[Non-Functional Requirements for Control Center
[26](#non-functional-requirements-for-control-center)](#non-functional-requirements-for-control-center)

[Functional Requirements for SAP LOB Product Integration (PI)
[27](#functional-requirements-for-sap-lob-product-integration-pi)](#functional-requirements-for-sap-lob-product-integration-pi)

[Non-Functional Requirements for SAP LOB Product Integration (PI)
[27](#non-functional-requirements-for-sap-lob-product-integration-pi)](#non-functional-requirements-for-sap-lob-product-integration-pi)

[**Possible Solution Approaches**
[28](#possible-solution-approaches)](#possible-solution-approaches)

[Embedded iFrame Integration
[28](#embedded-iframe-integration)](#embedded-iframe-integration)

[Custom Integration for Each SAP Product
[28](#custom-integration-for-each-sap-product)](#custom-integration-for-each-sap-product)

[Adapter Layer on SAP BTP (Control Center) -- Preferred Option
[28](#adapter-layer-on-sap-btp-control-center-preferred-option)](#adapter-layer-on-sap-btp-control-center-preferred-option)

[**Closing Summary** [30](#closing-summary)](#closing-summary)

# **Executive Summary**

Modern enterprises face a critical challenge: engagement across
customers, suppliers, partners, and employees is fragmented,
inconsistent, and inefficient. Disconnected systems and siloed processes
create unnecessary cost, risk, and missed opportunities. To address
this, SAP will deliver an enterprise-wide engagement layer that unifies
communication and orchestrates intelligent, context-aware interactions
across all lines of business.

**Opportunity**

- Engagement now happens everywhere, not just in the front office. Every
  team interacts with external and internal audiences, but these teams
  lack shared context.

- Silos drive inefficiency, risk, and brand inconsistency.

- Provide SAP customers with a context aware engagement tool.

- Competitors like Microsoft and Oracle have the building blocks but are
  not publicly positioning an enterprise-wide engagement layer.

**SAP's Strategic Advantage**

- Opportunity to leverage SAP Engagement Cloud and SAP's data foundation
  to gain insights into our customers' end-customers - enabling SAP to
  deliver more value and strengthen strategic partnerships.

- SAP's Business Data Cloud (BDC) and AI-first strategy provide the
  foundation for a unified engagement capability.

- By introducing an engagement-layer, SAP transforms its suite from
  process automation to cross-LOB engagement which strengthens its
  leadership in enterprise software, in line with Gartner's Total
  Experience[^1] approach that unifies customer, employee, user, and
  multi-experience for holistic engagement and consistent experiences.

**Vision and First Steps**

- Long-Term Goal: An autonomous, AI-driven orchestration engine that
  powers intelligent and personalized engagement across all business
  relationships.

- Initial Phase (2026): Launch a centralized engagement service and
  embedded capabilities within SAP products, enabling:

  - Unified branding and messaging

  - Event-based triggers and orchestration

  - Shared engagement context across teams

  - Monitoring, signal collection, and insights

**Expected Outcomes**

- Lower operational costs for an enterprise and reduced risk through
  centralized governance.

- Consistent brand experience across customer, supplier, and employee
  interactions.

- Improved customer, supplier, and employee experiences via consistent,
  context-aware engagement.

- Expanded SAP footprint and differentiation in the enterprise market.

**\**

# **Terminology**

+--------------------+-------------------------------------------------+
| **Term**           | **Definition**                                  |
+====================+=================================================+
| **SAP Engagement   | Enterprise Edition of SAP Engagement Cloud: new |
| Cloud Editions**   | cloud-based offering for large enterprise       |
|                    | customers.                                      |
|                    |                                                 |
|                    | Emarsys Edition of SAP Engagement Cloud:        |
|                    | existing Emarsys offering targeting small- and  |
|                    | medium-sized enterprises.                       |
+--------------------+-------------------------------------------------+
| **SAP Customer**   | The company that has purchased SAP software and |
|                    | is now a customer.                              |
+--------------------+-------------------------------------------------+
| **User / Business  | End-users of an SAP product                     |
| Users**            |                                                 |
+--------------------+-------------------------------------------------+
| **Administrator**  | The individuals responsible for service         |
|                    | configuration. This may be an IT or Ops team    |
|                    | member. It will vary by customer                |
+--------------------+-------------------------------------------------+
| **End Customer**   | Customer of an SAP Customer                     |
+--------------------+-------------------------------------------------+
| **Contextual       | Engagement dynamically tailored based on        |
| Engagement**       | real-time behaviors, lifecycle stage, and       |
|                    | signals across all business relationships.      |
+--------------------+-------------------------------------------------+
| **On Behalf        | A communication sent from a named user (e.g.,   |
| Sending**          | Account Executive). Note: out of scope for MVP  |
|                    | but core going forward.                         |
+--------------------+-------------------------------------------------+
| **Engagement       | Actions triggered by EC such as e-mail or SMS.  |
| Execution**        |                                                 |
+--------------------+-------------------------------------------------+
| **Event Trigger**  | A system-generated event (e.g., quote created,  |
|                    | case closed) that activates an engagement.      |
+--------------------+-------------------------------------------------+
| **Engagement       | Business logic defined to manage when           |
| Business Rules**   | engagement execution should or should not       |
|                    | happen.                                         |
+--------------------+-------------------------------------------------+
| **Signals**        | An observed behavior or event captured within   |
|                    | EC.                                             |
+--------------------+-------------------------------------------------+
| **Signal           | The process of ingesting and recording signals  |
| Collection**       | for reporting and analytics.                    |
+--------------------+-------------------------------------------------+
| **Interest**       | The product or topic a contact is engaging with |
|                    | (content, forms, web activity).                 |
+--------------------+-------------------------------------------------+
| **Intent / Intent  | Behavioral signals indicating readiness to      |
| to Buy**           | enter a sales cycle.                            |
+--------------------+-------------------------------------------------+
| **Autonomous       | AI-driven decisioning that determines next      |
| Orchestration**    | steps and executes engagement automatically     |
+--------------------+-------------------------------------------------+
| **Engagement       | The notification shown in SAP products (e.g.,   |
| Updates**          | "Quote Reviewed," "ABC Co. Registered for       |
|                    | Event").                                        |
+--------------------+-------------------------------------------------+
| **Engagement       | A summarization of key contextual data and      |
| Profiles**         | interactions at the contact, account, supplier, |
|                    | or employee level                               |
+--------------------+-------------------------------------------------+
| **Demand Units /   | A set of contacts within an account             |
| Buying Groups**    | participating in a shared buying cycle.         |
|                    | Typically Demand Units is a term synonymous     |
|                    | with Marketing and Buying Groups with Sales.    |
+--------------------+-------------------------------------------------+
| **Content          | A predefined communication template such as     |
| Templates**        | e-mail or SMS.                                  |
+--------------------+-------------------------------------------------+
| **SAP BDC**        | Short for SAP Business Data Cloud.              |
+--------------------+-------------------------------------------------+

**\**

# **Introduction**

Organizations ~~increasingly~~ operate in a world where every team -
front office and back office alike - engages continuously with
customers, suppliers, partners, and employees. Yet these interactions
remain fragmented across disconnected systems, inconsistent processes,
and isolated lines of business. The result is an enterprise that
communicates often, but not cohesively, creating unnecessary cost, risk,
and missed opportunity.

To understand why a new approach is required, it's essential to examine
four realities shaping enterprise engagement today: how engagement now
happens everywhere, how silos create inefficiency, how no team sees the
full relationship picture, and why companies must move toward an
AI-based always-on, context-aware engagement foundation that works
across the entire business.

**1. Engagement happens everywhere, not just in the front office.**

Marketing, Sales, Service, Procurement, Supply Chain, HR, Finance, and
Operations all communicate with external and internal audiences - but
they often do it independently, with different systems, messaging, and
context.

**2. Disconnected teams create enterprise-wide cost, risk, and
inefficiency.**

- Delayed detection of supplier risk

- Missed customer revenue signals

- Employee disengagement and turnover

- Higher operating costs due to duplicated effort

**3. No line of business has a complete picture of the relationships
they touch.**

Without shared context on a customer, supplier, partner, or employee
relationship:

- Sales may act without awareness of a service issue

- Procurement may engage a supplier unaware of past compliance
  violations

- HR may communicate without understanding employee sentiment

- Finance may miss credit or risk-related signals

- Customer teams may send messages that conflict with legal, compliance,
  or do not take the contextual state of relationship into
  consideration.

**4. Enterprises need an always-on,** **context-aware engagement layer
that works on behalf of all teams.**

This engine must:

- Functions as a unified engagement layer across all business
  relationships

- ensure consistent, on-brand engagement

- detect revenue opportunities and risks in real time

- provide AI-driven next-step actions to any team

- orchestrate and activate communications across channels and systems

- eliminate duplication across departments

**[5.]{.mark}** **Brand inconsistency across teams and channels**

**SAP Rationale**

1.  From an SAP perspective, multiple tools across the portfolio address
    parts of this problem, but Product Managers consistently note that
    these capabilities - while important - rarely rise to the top of
    individual product roadmaps.

2.  The SAP BDC strategy is only as good as the utilization and
    consumption of the data. For CX, the consumption goes beyond
    reporting and analytics. BDC can be / should be the underlying data
    foundation to support the enterprise engagement vision, but this
    will take time.

3.  An enterprise-wide engagement layer is a natural extension of SAP's
    strategic priorities. With the SAP suite, an AI-first strategy, and
    the Business Data Cloud forming a unified data foundation, SAP is
    uniquely positioned to deliver engagement capabilities across the
    SAP product portfolio and strengthen our leadership in the
    enterprise software market.

4.  There are few companies in the world capable of delivering such
    value to its customers - Microsoft and Oracle being the top 2 aside
    from SAP. Like SAP, each have the relevant building blocks yet
    neither appears to publicly be positioning an enterprise-wide
    engagement layer.

5.  Beyond connecting SAP products, there is a significant opportunity
    for SAP to deepen its understanding of our customers' end-customers.
    This insight can inform product innovation, improve engagement
    strategies, and differentiate SAP as a partner that drives outcomes
    across the entire value chain.

**This creates a clear opportunity for SAP.**\
By delivering an engagement layer across the portfolio, SAP can expand
its footprint within the installed base and differentiate itself for new
customers seeking best-in-class enterprise solutions. Our existing suite
and AI-first strategy become significantly more powerful when anchored
by a unified, cross-LOB engagement capability.

**Key Questions**

***What is the impact to*** ***SAP's core value prop?***

The introduction of an enterprise-wide engagement layer strengthens
SAP's core value proposition by turning SAP's end-to-end suite, unified
data foundation, and AI-first strategy into a *differentiated,
outcome-driving capability* that no competitor currently delivers. It
elevates SAP from powering business processes to powering coordinated,
intelligent engagement across customers, suppliers, employees, and
partners - something only a connected suite can achieve.

- An Engagement layer will strengthen both the SAP BDC narrative and our
  enterprise story bringing the back and front-office together.

- An Engagement layer transforms SAP's suite from individual LOB
  applications into a unified enterprise platform, expanding SAP's value
  from process automation to holistic, cross-LOB engagement outcomes.

- SAP becomes the vendor to take the first steps towards autonomous
  orchestration, decisioning and activation of the next best action
  across [all business relationships]{.underline}.

- Our BDC and AI strategy is powerful, but adding an engagement layer
  across the customer, supplier, and employee lifecycle completes SAP's
  end-to-end vision.

- And it does ensure brand consistency and contextual engagement across
  all shared business relationships.

***How can Engagement Cloud address the problem statements?***

1.  **Engagement happens everywhere, not just in the front office.**

The Engagement Cloud gives every SAP product - Sales, Service, Commerce,
Ariba, SuccessFactors, S/4, Supply Chain, Finance - a shared, consistent
way to communicate and act on behalf of the enterprise.

- Each LOB no longer builds its own messaging or execution.

- Engagement transforms to coordinate across all business relationships.

- Products across SAP's suite gain the ability to send the right message
  at the right time in the context of the current state of the
  relationship.

**Result:** Engagement becomes an enterprise capability, not a
departmental one.

2.  **Silos create enterprise-wide cost, risk, and inefficiency.**

Engagement Cloud eliminates duplicate engagement systems, inconsistent
messaging templates, and siloed communication triggers by centralizing:

- branding and message templates

- event-based triggers

- orchestration and activation

- It also reduces risk by ensuring messaging and actions taken never
  conflict across teams (e.g., service → sales → finance).

**Result:** Lower cost, reduced risk, fewer manual steps, and consistent
enterprise-grade communications.

3.  **No line of business has a complete picture of the relationships
    they touch.**

While BDC unifies the data, the Engagement Cloud becomes the execution
mechanism that *uses* this data.\
It ensures:

1.  every engagement is informed by shared context

2.  all teams can see what others communicated

3.  engagement history is visible across the suite

4.  customers, suppliers, and employees receive aligned messaging across
    channels

**Result:** Every SAP product engages with the full relationship
context - reducing blind spots across LOBs.

4.  **Enterprises need an always-on, context-aware engagement layer that
    works on behalf of all teams.**

The Engagement Cloud is built to *operate **on behalf of the
enterprise***, not a single LOB. It:

- listens to signals from any SAP product

- applies enterprise rules and brand governance

- determines the right channel and timing

- executes the correct engagement automatically or via assisted triggers

> This creates the foundation for future AI-driven orchestration while
> delivering immediate value through centralized execution.

**Result:** SAP delivers the first cross-LOB engagement engine capable
of supporting autonomous orchestration across the enterprise.

***What is the planned first step to achieving the longer-term
vision?***

The team will focus on an SAP-product agnostic approach in which the
first set of engagement capabilities are distributed across the SAP
product line with a centralized activation service. This first step will
serve as the engagement layer foundation.

*Why is this the first step?*

In choosing this path, EC can deliver the first set of use cases across
the portfolio. The initial services will serve as an application
foundation to be expanded upon with each additional step taken.

**Timeline for Initial Phase**

- 2026.Q1/2605 Release: Figma Prototype for Internal Demo, High-Level
  Technical Solution Design & Simple Standalone Proof-of-Concept
  Application to Showcase to Stakeholders

- 2026.Q2/2608 Release: Technical Prototyping

- 2026.Q3/2611 Release: Solution Development

- 2026.Q4/2702 Release: SAP-internal Early-Adopter version for selected
  LoB

***What is the High-Level Product Definition?***

We are enhancing the engagement platform by introducing two major
components. The first is a centralized application that enables teams to
configure and activate engagements, monitor usage, and collect signals
in one place. The second is an embedded engagement service within each
line-of-business product, allowing users to define business rules and
sender settings directly where they work. Together, these additions
create a consistent, governed, and context-aware engagement capability
across the enterprise. Engagement updates, insights and profiles will
also be delivered to the business end-users across the SAP portfolio of
products. Joule will serve as the basis for a future Engagement Agent.

While the first steps will be event-based content execution, use cases
will expand over time -- giving business teams a complete set of
engagement capabilities to use. Longer-term, product definition will
shift to an autonomous, AI-based solution focused on content creation,
orchestration, decisioning and activation of the next best step.

- Engagement Service "Control Center"

- SAP Product Level Configuration of Engagement Service

- Engagement 360 (Profiles and Insights)

- Engagement Agent

***How does this align with SAP Business Data Cloud?***

It is unclear if SAP BDC will serve as the centralized data foundation
in the first steps. BDC data consumption will evolve over time as
requirements and underlying dependencies are met.

**\**

# **Stakeholders and Users**

**Stakeholders**:

While the intent is to develop services that are SAP product agnostic,
there are front-runner products that EC will work with:

- SAP Sales Cloud

- SAP Service Cloud

- SAP SuccessFactors / SmartRecruiters

- SAP Ariba

  **Users**

  Users will vary throughout the SAP portfolio of products, but the
  following personas should be considered.

  **Content Creation**

Predefined content will be made available based upon line of business
communication needs. Should additional content need to be created, it
will be created in EC initially. This can be a member of the marketing
team / EC end-users.

The Engagement Cloud product team will source the most used
communications and / or templates provided in SAP products today.

**Configuration and Activation**

It can be assumed that this will be performed by a member of an IT and /
or Operations team. There will be two levels of configuration required:

1.  The configuration and activation needed to enable engagement
    services within one or more SAP products and the selection of
    content to be activated.

- Additional configuration will be needed at the SAP product level. This
  configuration may be performed by the IT system administrator, or a
  customer may choose to have an operations team member define the usage
  of content.

**Users**

The user types will vary across SAP products, but these are the daily
hands-on users of an SAP product. For example, Account Executives,
Service Agents, HR Hiring Manager, Procurement or Supplier Managers.

**\**

# **Success Measurement and Reporting**

There are multiple elements to success measurement:

## Utilization

Usage will need to be monitored:

- SAP Product Activation

- Content Activation Per Product

- Content Utilization Per Product

- \# of Users Per Product

- \# of Daily Active Users

- Usage Trending

- Time to Value

Product design will take this into consideration via the centralized
service where product activation and configurations are made.
Additionally, the tracking of which customers will be required:

- Customer

- Industry

- Company Size

- Business Model (B2B, B2C, B2B2C)

- SAP Footprint

- Existing, New Customer Indicator

## Revenue 

Commercialization has yet to be determined, but there are several
potential paths considerations to be made with the most obvious and
immediate path being transactions (engagement executions).

**Transactional Volume-** by leading with event-based execution, there
is tremendous potential to derive revenue from execution volume alone.
Estimates will need to be established with the front-runner product
teams.

- Statistics show that a sales team of 250 can send 10,000 e-mails in a
  day -- on the low end. Sales Engagement Platforms such as Outreach can
  send upward to 30,000 due to the usage of automation. In an average
  month, numbers can reach nearly 1 million.

- A retail company with 10 recruiters can send anywhere from 700 to
  1,400 e-mails per day. Automation can nearly triple that number.

- A medium-sized manufacturing company with 2,500 orders per day can
  send upward to 750,000 messages per month.

While the transactional volume will vary from one product to another,
the value is in compounding the usage across SAP products.

## Customer Success Measurement

The value recognition on a customer basis should be considered. The
engagement services to be developed will provide customer benefits that
are predominately intangible. While it will not be MVP ready,
consideration should be made to develop a Value Dashboard. This
dashboard can provide time savings, steps eliminated, engagement scores,
etc. Incorporating such a dashboard can not only help SAP customers
understand the value, but it can also help sell the value once active
customers are established.

The Value Dashboard will need to look across all SAP application usage
and be available for each SAP product consuming the services.

# **Product Definition**

The longer-term vision is an autonomous, AI-driven orchestration engine
that centrally manages the decisioning and activation of engagements
across all business relationships - including employees, vendors,
customers, and prospects. Joule becomes the intelligence layer powering
an Enterprise Engagement Agent that delivers insights, recommended
actions, and the ability to act in a role-based, context-aware manner.
This engine will trigger both internal and external actions, whether
fully automated or initiated by end users, enabling coordinated,
intelligent engagement across the entire enterprise. The objective is to
interact in the context of any business relationship with end customers
based on their real-time context and deliver personalized, timely
interactions.

There are many foundational elements that need to be established by
Engagement Cloud and SAP Business Data Cloud. This product will evolve
over time and start with an initial set of services in 2026. The initial
foundation will need to be established in which content and programs
created in Engagement Cloud are made available to SAP products. This
will entail the establishment of a centralized application, as well as
the activation of engagement services within specific SAP products.
These services will be developed in an SAP product agnostic manner
allowing for scalability upon exiting the pilot / beta stages.

Here is a brief overview services and features.

## Customer Data Onboarding

It will be necessary to have the contact, account and business
relationship data in Engagement Cloud. At some point, SAP BDC should be
the primary source of replicating this data to EC. Direct integration
will be required for some scenarios regardless -- most notably Commerce,
Loyalty, Sales & Service Cloud.

> **Sales & Service Cloud Prospects & Customers:** For customer data,
> whether a consumer or B2B contact, it should not be too extensive of
> an effort. As part of the Sales & Service scope for H1 2026, a data
> replication between Sales Cloud and EC will be developed. This will
> establish the marketing universe for customers of SAP Sales & Service
> Cloud. Scope includes not only the replication of data but also
> updates with a bi-directional interface established to support such
> scenarios as Lead, Case, or Task Creation, for example.
>
> **S/4 Customers:** It cannot be assumed that every customer will also
> be a Sales & Service Cloud customer and data replication will also be
> required from S/4. Engagement Cloud will never update S/4 data and
> while effort will be less, the EC contact data model may need to be
> extended allowing access to more specific data about the contact. The
> business partner role should minimize effort.
>
> **S/4 Suppliers:** This can be accomplished when the S/4 customer data
> is replicated. This may or may not require a change in data model. The
> business partner role should minimize effort.
>
> **Ariba Suppliers:** This will be like replication of S/4 supplier
> contacts in data model. Timing will dictate whether this is a direct
> integration scenario, or the data is obtained from SAP BDC.
>
> **Employees**: This will require a deeper look at the data model, and
> particularly PII sensitive data. It is assumed that some enhancement
> of data model may be needed.

## Engagement Service "Control Center"

This Control Center is the centralized service where configurations and
activations are set per SAP product.

Feature 1

Product Activation - This service will give customers the ability to
enable the usage of the engagement services directly within an SAP
product. This is where a product will be enabled, and the available
content presented.

Feature 2

Content Activation - Content created in EC will be tagged for a specific
SAP product / line of business and released for usage. It is assumed
that not all content released will be relevant to all customers,
therefore customers will choose to activate specific content to be made
available within the respective SAP product.

Feature 3

Content Library - Customers will need to apply branding, assets, and
edit the messaging. How this will be achieved is to be evaluated and
determined. For MVP, it can be assumed to be addressed within Engagement
Cloud. It will need to be separate from EC in the mid-term. Edit
capabilities should be considered for RTC if the initial pilots are
beyond Sales & Service Cloud.

Feature 4

Monitoring - A monitoring of content released and utilized will be
required. This implies a centralized data foundation that is collecting
the utilization of content on an SAP product level. Each time a template
is used, a logging of usage is made. This will also ensure the needed
data is available for usage reporting and to progress with the usage of
AI / ML in the future.

Feature 5

Signal Collection - As engagements are triggered out of EC, responses
and signal data is recorded. While this may only entail opens and
click-throughs initially, form submissions, customer actions and other
events should be assumed. The logging of a response or signal should be
replicated to the same data foundation as monitoring. This allows for
the outcome-oriented reporting, and it will serve as the foundation for
future AI / ML use cases. Additionally, this data will be used to
trigger the update service within each SAP product.

Feature 6

Engagement 360 Activation - Customers will have the ability to configure
what response and signal data can be released to the business end-users.
The determination of what to send and to whom will be present on two
levels. Level 1 will be the administrators enablement of updates to be
made in an SAP product along with what responses, events or signals.
Level 2 will exist within the SAP product and give business end-users
the ability to define what updates should be visible.

It should be noted that the data collected from marketing executions
should also be included. These are the use cases scenarios prepared and
executed out of EC by a marketing business user. There will be use cases
in which a customer-facing team is alerted of a marketing executed
campaign. For example, event invites have been sent out and an Account
Executive has customers that have registered.

Feature 7

Engagement Profiles -- these will be established as part of the
Engagement 360 scope but will rely on the data foundation established
for monitoring and signal collection. Profiles can be that of a B2C
Consumer, B2B Contact, B2B Account, Supplier, or Employee. They are also
planned in support of specific use cases such as Lead Handover to Sales.
A Sales Team will receive an engagement summary of all preceding events
leading to the lead handover. This is also what would be envisioned to
accommodate Demand Unit / Buying Groups requirements vs. an extensive
build.

Feature 8

Value Dashboard -- a dashboard focused on providing outcome-oriented
customer value should be provided to customers. The value should be
presented across all SAP applications and on a product level as well.

## SAP Product Level Engagement Services

This service is accessible directly within the SAP Product. It is the
service in which the needed configurations are made to activate content.

Feature 1

Content Configuration & Activation- The usage of content will need to be
configurable and include the ability to set business rules and sender on
a per content basis. This will include business rules of when to
automatically trigger the execution of a communication from EC and who
the sender should be -- company or on-behalf. The content should be
accessible to view within the configuration tool. The Sales Cloud
Auto-Flow feature is a good example of how business rules and sender
settings could be imagined -- screenshot below.

Administrators should have the ability to activate, pause or stop the
utilization of content by business users. They should also be able test
content. Testing is to ensure the content is triggered as expected,
looks as expected and the send from is as expected can be assumed.

![](media/image1.png){width="1.8425207786526685in"
height="0.966988188976378in"}

Feature 2

Monitoring - Monitoring should be available to SAP products within the
product directly but delivered as a sub-service to the monitoring that
will be needed across all applications. This monitoring should be
utilized on the product level.

Feature 3

Value Dashboard -- this dashboard should be accessible on the product
level. This dashboard should be focused on outcome-oriented metrics and
could potentially showcase such things as time savings, process steps
eliminated, response rates, conversions, when possible, engagement
levels -- rising and declining and updates received.

## Engagement 360 (Profiles and Insights)

Feature 1

Engagement Updates - The engagement update should be distributable to
the home page of an end-user as configured in the centralized service
and within the SAP product.

Feature 2

Engagement Update Customization - Business end-users should have the
ability to define which responses and signals they want to see in a home
page feed. This will be expanded upon over time. For now, selected
responses and signals should be viewable within the home page. This feed
will also include marketing events when relevant. For example, an
Account Executive having exposure to customer inclusion in a marketing
campaign, or the event registration response mentioned above.

Feature 3

Engagement Profile - Engagement Profiles will serve as a summarization
of what a business user needs to know in the context of their role.
Profile data should be distributable on the master records as well --
Customer, Supplier, Employee. Lead Profiles have also been identified in
the context Sales Cloud in which the sales teams have an AI-generated
summarization of what they need to know -- contacts engaging, previous
events, demand unit summary, scores and analytics.

Feature 4

Engagement Insights with Recommended Actions -- As data becomes
available, engagement insights will be generated via AI and like the
Profiles be provided in the context of the business user role. For
example, Sales Manager, Account Executive, Service Manager, Recruitment
Manager, Alumni Manager, Supplier Manager, or Supply Chain Manager.

The initial production of Insights may be line of business and
role-specific, but as data becomes available, insights should also
become cross-organizational.

For example, a top customer is suddenly not buying as much or paying
invoices on time and a contract renewal is due 45 days. The account
executive may have no knowledge of the declining volume and on-time
payments. In the meantime, there were also a series of order delays that
have taken place in the past four months, and the engagement levels have
dropped significantly. There is clearly a potential risk to be
addressed. More advanced insights with internal activation should be
considered as technical assessments are performed.

Feature 5

Product Recommendations and Offers -- Within the CX space, there is
tremendous value in giving all customer-facing and experience teams
access to product recommendations and offers. Such analytics can be
beneficial to increasing deal values, order amounts while giving teams,
such as service and loyalty, the ability to turn a negative situation
into a positive or reward customers.

## Engagement Agent

The future Engagement Agent will assist business users in
engagement-related activities. As seen in earlier prototypes, the agent
should assist in completing tasks such as content and program selected,
audience definition and reporting in the initial steps.

# **Engagement Services Process Flow**

The process flow below represents the current MVP vision of a
centralized and distrusted engagement services with an explanation below
that includes the Sales Quote example displayed.

![](media/image2.png){width="5.662945100612424in"
height="2.733552055993001in"}

+---------------+--------------------------------+-----------------------+
| Step          | Description                    | Example               |
+===============+================================+=======================+
| 1 Onboard     | Prior to preparing content, it | Sales Cloud master    |
| Universe      | will be necessary to replicate | data has been         |
|               | the contact universe. Contacts | replicated to EC.     |
|               | may be that of a customer,     |                       |
|               | supplier or employees          |                       |
+---------------+--------------------------------+-----------------------+
| 2 Create and  | Content may be predefined, or  | There is a            |
| Tag           | the customer may produce their | personalized sales    |
|               | own content. Tagging can be    | quote confirmation    |
|               | used initially to indicate     | that resides in       |
|               | which SAP product should have  | engagement cloud. Two |
|               | access to the content.         | templates -- one      |
|               |                                | personalized for      |
|               |                                | on-behalf use cases.  |
+---------------+--------------------------------+-----------------------+
| 3 Activation  | Configure service deployment   | The Sales Quote       |
|               | for SAP products and activate  | Confirmation content  |
|               | templates for usage on a per   | is now viewable and   |
|               | product basis.                 | available for use in  |
|               |                                | the customer Sales    |
|               |                                | Cloud tenant.         |
+---------------+--------------------------------+-----------------------+
| 4             | Business Rules and Sender      | Business Rule -- A    |
| Configuration | Settings are applied for each  | new quote is created  |
|               | item of content. Additional    | or updated and the    |
|               | activation is required.        | Quote Amount \< 100k  |
|               |                                |                       |
|               |                                | Send On-Behalf of     |
|               |                                | Quote creator.        |
+---------------+--------------------------------+-----------------------+
| 5 Create      | The business user creates a    | Sales Quote is        |
| Transaction   | new transaction and saves.     | created, and the      |
|               |                                | calculated amount is  |
|               |                                | 965k                  |
+---------------+--------------------------------+-----------------------+
| 6 Record      | The event data is transferred  | The sales quote event |
| Usage &       | to the centralized service,    | data is transferred   |
| Activate      | utilization is recorded, and   | to the centralized    |
|               | EC is activated.               | service.              |
+---------------+--------------------------------+-----------------------+
| 7 Record and  | The event is recorded, and the | Sales Quote           |
| Execute       | confirmation email is sent.    | Confirmation is sent  |
|               |                                | to prospect -- as an  |
|               |                                | on-behalf and         |
|               |                                | personalized          |
|               |                                | engagement.           |
+---------------+--------------------------------+-----------------------+
| 8 Receives    | The email is sent and received | The quote is reviewed |
| and Reacts    | by the contact who opts to     | by the prospect, and  |
|               | open and act.                  | they choose to        |
|               |                                | accept.               |
+---------------+--------------------------------+-----------------------+
| 9 Signal      | The open, click and acceptance | Sales Quote is        |
| Capture       | signals and responses are      | accepted.             |
|               | collected in EC.               |                       |
+---------------+--------------------------------+-----------------------+
| 10 Signal     | All signals related to the     | The Sales Quote       |
| Collection    | quote confirmation are         | Acceptance will be    |
|               | collected in the centralized   | transferred to Sales  |
|               | control center.                | Cloud                 |
+---------------+--------------------------------+-----------------------+
| 11 Feed       | The account executive has a    | Quote Accepted by ABC |
| Update        | new update.                    | Co.                   |
+---------------+--------------------------------+-----------------------+

# **Engagement Cloud Requirements**

There will be several enhancements to be made within Engagement Cloud.

**Content Creation**

The content creation step will be impacted by several enhancement
requests. An example is shown below. UX and customer input will validate
or alter this initial concept.

![](media/image3.png){width="4.620259186351706in"
height="2.521958661417323in"}

**Enhancement 1 -** *Tagging*

Content produced to be used by a specific SAP Product / line of business
should be tagged. It should be possible to apply multiple tags including
but not limited to Product, LoB, Industry, Language. The tags used in
Engagement Cloud should be the same filters available within the Control
Center.

Standards can be applied out-of-the-box with additional configuration
where relevant. It should not be possible to tag content for products
that have not been configured. A broader consideration to configuration
can be made and AI used where possible (e.g. auto-tagging with review
process can be considered).

**Enhancement 2 --** *Status Management / Workflows*

While not required in the first steps, it can be assumed that status
management with workflow capabilities will be required. It will need to
be verified, but it can be assumed that there will be customers that
have marketing create the content and an approval prior to release will
be required. This can be true within the marketing line of business.

The content producer can submit for approval. The approver can accept or
reject with reason. When accepted, the content is released to the
"control center".

**Enhancement 3 --** *Release to "Control Center"*

It should not be assumed that all content created in Engagement Cloud is
also available within the Control Center. Content will need to be
flagged / "released" which in turn will make the content available
within the Control Center. Content released should be released with an
inactive status within the Control Center. It should be possible to
pause, change to inactive, reactivate, or archive the content. This will
require a broader concept.

**Enhancement 4 --** *Customer Branding*

Branding will need to be applied to the content that customers choose to
use. The ability to apply branding across templates should be the goal
to limit manual preparation.

**\**

# [Usage of AI]{.mark} **-- In progress**

[]{#_Toc217031741 .anchor}The usage of AI will need to be addressed
throughout the product definition process and will be documented here.

[]{#_Toc217031742 .anchor}***AI Considerations***

[]{#_Toc217031743 .anchor}Content Creation:

- []{#_Toc217031744 .anchor}Copy Template

- []{#_Toc217031745 .anchor}Message Generation

- []{#_Toc217031746 .anchor}Branding of Templates

- Form Creation

Execution

- Send Time

- Preferred Channel

#  ****

# **Use Cases**

Use cases are divided between the configuration of the engagement
services and the business user utilization of the engagement services
within SAP products.

## Engagement Service Activation and Configuration Use Cases

Specific use cases will vary by SAP product and line of business;
however, the business need is consistent regardless of which SAP product
is consuming the services.

+-----------------+-----------------+-----------------+-----------------+
| **Use Case**    | **Description** | **User          | **Notes**       |
|                 |                 | Persona**       |                 |
+=================+=================+=================+=================+
| Content         | Create content  | SAP Product     | Consideration   |
| creation        | within          | provided        | of tagging and  |
|                 | Engagement      | content and     | business area   |
|                 | Cloud and tag   | Marketer within | concept should  |
|                 | for SAP product | the customer    | be made         |
|                 | usage.          | organization    |                 |
+-----------------+-----------------+-----------------+-----------------+
| Customer        | When a new      | Marketer within | To be designed  |
| branding of     | customer is     | customer        |                 |
| content         | enabled,        | organization    | To be           |
|                 | company         |                 | discovered --   |
|                 | branding,       |                 | should the edit |
|                 | assets and      |                 | of templates    |
|                 | messaging will  |                 | live here       |
|                 | need to be      |                 | initially? How  |
|                 | applied         |                 | to apply        |
|                 |                 |                 | branding across |
|                 |                 |                 | all templates   |
|                 |                 |                 | for a customer? |
+-----------------+-----------------+-----------------+-----------------+
| SAP product     | Enablement of   | IT / Ops Team   | To be designed  |
| activation      | the engagement  | Member          |                 |
|                 | services within |                 |                 |
|                 | a specific SAP  |                 |                 |
|                 | product.        |                 |                 |
+-----------------+-----------------+-----------------+-----------------+
| Content Review  | Give system     | IT / Ops Team   | To be designed  |
| and Release to  | administrators  | Member          | --              |
| SAP product     | the ability to  |                 | Consideration   |
|                 | review the      | Business User   | to be made for  |
|                 | content and     | Content Reviews | the fact that   |
|                 | activate it for | TBD             | the business    |
|                 | usage within    |                 | end users will  |
|                 | the specific    |                 | also need to    |
|                 | SAP product     |                 | review for      |
|                 |                 |                 | selection.      |
+-----------------+-----------------+-----------------+-----------------+
| Content         | Ops team        | Ops Team        | To be designed  |
| configuration   | members can     |                 | --              |
| within an SAP   | review the      |                 |                 |
| product         | content         |                 | This is the     |
|                 | available for   |                 | service to be   |
|                 | usage and apply |                 | distributed /   |
|                 | necessary       |                 | enabled within  |
|                 | configuration   |                 | an SAP product. |
|                 | and business    |                 | Consider Sales  |
|                 | rules           |                 | Cloud           |
|                 |                 |                 | Auto-Flows as   |
|                 |                 |                 | example to      |
|                 |                 |                 | build this      |
|                 |                 |                 | service.        |
+-----------------+-----------------+-----------------+-----------------+
| Content testing | Simulation      | Ops Team        | This can wait   |
|                 | testing         |                 | for customer    |
|                 | scenario in     |                 | feedback        |
|                 | which the user  |                 |                 |
|                 | providing the   |                 |                 |
|                 | configuration   |                 |                 |
|                 | can perform a   |                 |                 |
|                 | test.           |                 |                 |
+-----------------+-----------------+-----------------+-----------------+
| Value Dashboard | Dashboard       | IT, Ops Team    | This should     |
|                 | providing       |                 | exist across    |
|                 | visibility of   |                 | all             |
|                 | usage and       |                 | applications    |
|                 | value.          |                 | and on an       |
|                 |                 |                 | application     |
|                 |                 |                 | level.          |
+-----------------+-----------------+-----------------+-----------------+

## Business User Utilization of Engagement Services

Business use cases represent the use case scenarios that apply to a
specific end-user role with a specific SAP product. There will be
content that may apply to one or more lines of business and SAP
products. Additional breakdown of use cases will be required when the
front-runner is chosen.

Product design will need to account for the various methods and
mechanisms used today within each SAP product. For example, content
templates may be readily available for a business end-user to use at
their discretion, or there could be predefined business rules that
automate the sending of a communication.

The automated, trigger-based communications should be considered the
most logical first steps taken for MVP.

+---------------+-----------------+-----------------+-------------+-----------------+
| **Use Case**  | **Description** | **SAP Product** | **User      | **Content       |
|               |                 |                 | Role**      | Type**          |
+===============+=================+=================+=============+=================+
| Sales Quote   | When a new      | SAP Sales Cloud | Account     | Initial:        |
| Confirmation  | sales quote is  |                 | Executive   | One-Time        |
|               | created, an     |                 |             | Confirmation    |
|               | automated       |                 |             |                 |
|               | confirmation is |                 |             | Advanced: Sales |
|               | sent. Business  |                 |             | Quote           |
|               | rules and       |                 |             | Multi-Step      |
|               | sender          |                 |             | Program         |
|               | configuration   |                 |             |                 |
|               | may apply.      |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Sales         | When a new      | SAP Sales Cloud | Account     | Initial:        |
| Appointment   | appointment is  |                 | Executive / | One-Time        |
|               | created, send a |                 | Sales Team  | Confirmation    |
|               | confirmation to |                 | Member      |                 |
|               | the contact(s)  |                 |             | Advanced:       |
|               | of the account  |                 |             | Appointment     |
|               |                 |                 |             | Set, Appt       |
|               |                 |                 |             | Reminder,       |
|               |                 |                 |             | Post-Appt       |
+---------------+-----------------+-----------------+-------------+-----------------+
| Contract      | When a contract | SAP Sales Cloud | Account     | Initial:        |
| Renewals      | is set to be    |                 | Executive   | Trigger start   |
|               | renewed by a    |                 |             | of renewal      |
|               | specific date,  |                 |             | process.        |
|               | send an         |                 |             |                 |
|               | on-behalf       |                 |             | Advanced:       |
|               | message to the  |                 |             | multi-step      |
|               | customer        |                 |             | messaging       |
|               | contact to      |                 |             | throughout the  |
|               | start the       |                 |             | process         |
|               | renewal         |                 |             |                 |
|               | process.        |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Case          | Acknowledge     | SAP Service     | Service     | Initial:        |
| Confirmation  | that the case   | Cloud           | Agent       | Customer        |
|               | has been        |                 |             | created cases   |
|               | created, and    |                 |             | trigger         |
|               | someone will be |                 |             | confirmation    |
|               | in touch        |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Case Action   | If end-customer | SAP Service     | Service     | Initial: Send   |
| Required      | action is       | Cloud           | Agent       | automatically   |
|               | required        |                 |             | after X days of |
|               | without a       |                 |             | no action       |
|               | response, send  |                 |             |                 |
|               | a reminder      |                 |             |                 |
|               | message         |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Case Closure  | When a case is  | SAP Service     | Service     | Initial: Send a |
|               | closed, send a  | Cloud           | Agent       | one-time        |
|               | confirmation.   |                 |             | communication   |
|               |                 |                 |             |                 |
|               |                 |                 |             | Advanced: Allow |
|               |                 |                 |             | for the Service |
|               |                 |                 |             | Agent to send   |
|               |                 |                 |             | special offers  |
+---------------+-----------------+-----------------+-------------+-----------------+
| Case Program  | Combine the     | SAP Service     | Service     | Advanced:       |
|               | case creation,  | Cloud           | Agent       | Multi-step      |
|               | reminder and    |                 |             | automation      |
|               | closure into a  |                 |             | program         |
|               | single program  |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Supply Chain  | Message         | S/4             | Supply      | One-time        |
| Disruptions   | customers when  |                 | Chain       | communication   |
|               | there are       |                 | Manager     | to be sent.     |
|               | delays due to   |                 |             |                 |
|               | weather or      |                 |             |                 |
|               | utility system  |                 |             |                 |
|               | outages         |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Order         | Messaging to    | S/4             | Supply      | Multi-step      |
| Fulfillment   | customers of    |                 | Chain       | program with    |
| Progress &    | shipment        |                 |             | exception       |
| Delays        | progress for    |                 |             | handling such   |
|               | order to        |                 |             | as delays       |
|               | delivery.       |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Road          | Messaging to    | S/4             | Supply      | Requires more   |
| closures,     | carriers /      |                 | Chain       | specific        |
| weather       | logistics       |                 |             | personalization |
| notifications | providers       |                 |             | to be           |
|               |                 |                 |             | considered      |
+---------------+-----------------+-----------------+-------------+-----------------+
| Return        | Message to      | S/4             | SD / FI     | Initial: Single |
| Processed     | customers       |                 |             | confirmation    |
|               | informing of a  |                 |             |                 |
|               | completed       |                 |             | Advanced: one   |
|               | return with     |                 |             | step of a       |
|               | credit          |                 |             | broader return  |
|               |                 |                 |             | process         |
+---------------+-----------------+-----------------+-------------+-----------------+
| Supplier      | New regulation  | Ariba           | Procurement | Initial:        |
| Regulation    | and compliance  |                 | Manager     | Notifications   |
| Notifications | to be achieved  |                 |             | w/              |
|               |                 |                 |             | Personalization |
|               |                 |                 |             | of Regulation   |
|               |                 |                 |             |                 |
|               |                 |                 |             | Advanced:       |
|               |                 |                 |             | Automation      |
|               |                 |                 |             | Programs and    |
|               |                 |                 |             | Internal        |
|               |                 |                 |             | Notifications   |
+---------------+-----------------+-----------------+-------------+-----------------+
| Candidate     | Confirmation    | SuccessFactors  | Recruitment | To be discussed |
| Resume        | that HR has     | /               | Manager     | with HCM        |
| Accepted      | received a      | SmartRecruiters |             |                 |
|               | candidate's     |                 |             |                 |
|               | submission to a |                 |             |                 |
|               | job posting.    |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Interview     | Confirmation    | SuccessFactors  | Hiring      | To be discussed |
| Scheduled     | that an         | /               | Manager     | with HCM        |
|               | interview has   | SmartRecruiters |             |                 |
|               | been schedule   |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+
| Employee      | Guided          | SuccessFactors  | HR / Hiring | To be discussed |
| Onboarding    | multi-step      | /               | Manager     | with HCM        |
|               | process for new | SmartRecruiters |             |                 |
|               | hire onboarding |                 |             |                 |
+---------------+-----------------+-----------------+-------------+-----------------+

## Business User Updates and Insights

A feature will be developed in which business end-users will be able to
see engagement updates in a first step followed by insights with
recommended actions and engagement profiles in subsequent steps.

+--------------+-----------------+-----------------+-------------+---------------+
| **Use Case** | **Description** | **SAP Product** | **User      | **Update /    |
|              |                 |                 | Role**      | Insight**     |
+==============+=================+=================+=============+===============+
| Event        | AE's with       | SAP Sales Cloud | Account     | Update:       |
| Registration | customer        |                 | Executive   |               |
|              | assignment are  |                 |             | ABC Co        |
|              | updated when    |                 |             | Registered    |
|              | their account   |                 |             | for SAPPHIRE  |
|              | has contacts    |                 |             |               |
|              | registering for |                 |             |               |
|              | events.         |                 |             |               |
+--------------+-----------------+-----------------+-------------+---------------+
| Campaign     | Provide Sales & | SAP Sales &     | Sales       | Timeline:     |
| Inclusions   | Service Teams   | Service Cloud   | Teams,      |               |
|              | with knowledge  |                 | Service     | ABC targeted  |
|              | of currently    |                 | Agents      | for new       |
|              | running         |                 |             | product       |
|              | campaigns       |                 |             | introduction  |
+--------------+-----------------+-----------------+-------------+---------------+
| Signals from | Quote           | SAP Sales Cloud | Account     | Update:       |
| Executed     | Confirmation    |                 | Executive   |               |
| Engagements  | Opened with     |                 |             | Quote         |
|              | Click-through   |                 |             | Reviewed      |
+--------------+-----------------+-----------------+-------------+---------------+
| Form Submit  | Existing        | SAP Sales Cloud | Account     | Update:       |
|              | customer        |                 | Executive   |               |
|              | submits form    |                 |             | Customer AAA  |
|              |                 |                 |             | Inc showing   |
|              |                 |                 |             | interest in a |
|              |                 |                 |             | product that  |
|              |                 |                 |             | they do not   |
|              |                 |                 |             | purchase      |
+--------------+-----------------+-----------------+-------------+---------------+
| Service Case | Existing        | SAP Sales Cloud | Account     | Timeline:     |
|              | customer with   |                 | Executive   |               |
|              | open case       |                 |             | Case opened   |
+--------------+-----------------+-----------------+-------------+---------------+
| Delay of     | Existing        | SAP Sales Cloud | Account     | Update:       |
| Order        | customer's      |                 | Executive   |               |
| Delivery     | order is        |                 |             | Customer ASD  |
|              | delayed         |                 |             | has an order  |
|              |                 |                 |             | delay of 3+   |
|              |                 |                 |             | days.         |
+--------------+-----------------+-----------------+-------------+---------------+
| Weather      | All Service     | SAP Service     | Service     | Update:       |
| Disruption   | Agents covering | Cloud           | Managers    |               |
| Notification | the mid-west    |                 | and Agents  | Weather       |
|              | region in the   |                 |             | Disruption    |
|              | US              |                 |             | Notification  |
|              |                 |                 |             | Sent -- See   |
|              |                 |                 |             | Details       |
+--------------+-----------------+-----------------+-------------+---------------+
| Weather      | All Service     | SAP Service     | Service and | Same example  |
| Disruption   | Teams and       | Cloud / SAP     | Supply      | as listed     |
| Notification | Supply Chain    | S/4, Ariba      | Chain Teams | above, but    |
|              | Teams           |                 |             | with multiple |
|              |                 |                 |             | SAP Products  |
|              |                 |                 |             | and teams     |
|              |                 |                 |             | being         |
|              |                 |                 |             | notified.     |
|              |                 |                 |             | (Internal     |
|              |                 |                 |             | Notification  |
|              |                 |                 |             | Example)      |
+--------------+-----------------+-----------------+-------------+---------------+
| Interview    | A candidate has | SmartRecruiters | Recruitment | Update        |
| Scheduled    | accepted a      |                 | Managers    | provided via  |
|              | proposed        |                 |             | the preferred |
|              | interview day   |                 |             | method of     |
|              | and time        |                 |             | communication |
+--------------+-----------------+-----------------+-------------+---------------+
|              |                 |                 |             |               |
+--------------+-----------------+-----------------+-------------+---------------+

**\**

# **Use Case Prioritization for** **MVP and Release to Customer**

Our MVP will be an SAP-internal early adopter version for selected LoB.
The RTC phase will follow and should be defined collaboratively with the
frontrunner LoB.

**MVP -- Engagement Services Activation and Configuration**

The foundational services will need to be developed first. The product
definition entails establishing the initial services in an SAP product
agnostic manner -- saving time and allowing for scalability
post-piloting. This will include the following use cases:

**Centralized Application Service**

- **SAP Product Activation:** Enablement of engagement within a specific
  SAP product.

- **Content Review and Release to SAP Product**: Give system
  administrators the ability to review the content and activate it for
  usage within a specific SAP product.

- **Deployable Service to an SAP Product**

- **Content Configuration:** Ops team members can review the content
  available for usage and apply necessary configuration and business
  rules. (Not required for MVP but required for RTC)

**SAP Product Configuration**

- Configure Business Rules

- Assign Sender Settings

- Activate Template

- Select Update Content

**MVP -- SAP Business Use Cases**

The logical first step will be event-based and trigger execution from
EC. Such use cases are typically confirmations, transaction-based, or
may include a specific status update of a transaction created within an
SAP product. The usage of personalization in such use cases is static
and can be predefined with the necessary data from the triggering
system.

**Examples**:

- **Confirmation**: Candidate Application Submission

- **Transaction Creation**: Quote Creation

- **Transaction Update**: Case Closure

**\**

# **MVP Scope**

**In Scope**

- Manual Deployment and Management:

  - Engagement services are deployed and managed manually by
    administrators; no automated provisioning alongside SAP LOB products
    is included in the MVP.

- Manual Data Mapping Across Products:

  - Data integration between SAP LOB products is handled manually.

- Predefined Templates:

  - Engagement templates have to be predefined within Engagement Cloud.

  - Templates are visible in the Control Center but cannot be edited,
    previewed, or simulated there. To modify templates, users can
    navigate from the Control Center to Engagement Cloud..

**Out of Scope**

- Automated Deployment:

  - Automated provisioning, deployment, or lifecycle management of
    Engagement Services is not part of the MVP.

- Automatic Data Mapping:

  - Automatic or intelligent mapping of data across SAP products is not
    supported.

- Event Suggestion and Automation:

  - The system does not automatically suggest engagement events (such as
    follow-ups) based on user or system activity.

- Intelligent Content Creation:

  - Automated or AI-driven content creation and recommendations are not
    available in this MVP.

- On-Behalf Sending:

  - Sending communications on behalf of named users is not supported due
    to authorization challenges.

**\**

# **Requirements**

## Overview

The below table provides an overview of our requirements. Details can be
found in the below sub-sections.

**Format of requirement ID:** requirement type -- number

- (N)FR stands for (non-)functional requirement.

**Priorities**:

- **VH = very high**

- **H = high**

- **L = low**

+--------------------+-----------+-------------------------------+------------+
|                    | **ID**    | **Short Summary**             | **Priority |
|                    |           |                               | (VH, H,    |
|                    |           |                               | L)**       |
+:==================:+===========+===============================+:===========+
| > **Functional     | FR-CC-00  | Content Catalog               | VH         |
| > requirements**   |           |                               |            |
|                    +-----------+-------------------------------+------------+
|                    | FR-CC-01  | Content Tagging               | H          |
|                    +-----------+-------------------------------+------------+
|                    | FR-CC-02  | Register Event Triggers       | VH         |
|                    +-----------+-------------------------------+------------+
|                    | FR-CC-03  | Collect Signals               | VH         |
|                    +-----------+-------------------------------+------------+
|                    | FR-CC-04  | Usage Monitoring              | L          |
|                    +-----------+-------------------------------+------------+
|                    | FR-CC-05  | Content Preview               | VH         |
|                    +-----------+-------------------------------+------------+
|                    | FR-CC-06  | Content Simulation            | H          |
|                    +-----------+-------------------------------+------------+
|                    | FR-PI-00  | Event Trigger (Auto Flow)     | VH         |
|                    +-----------+-------------------------------+------------+
|                    | FR-PI-01  | Send On-Behalf                | L          |
|                    +-----------+-------------------------------+------------+
|                    | FR-PI-02  | Engagement Event Tracking     | H          |
|                    +-----------+-------------------------------+------------+
|                    | FR-PI-03  | Engagement Feed               | L          |
+--------------------+-----------+-------------------------------+------------+
| > **Non-functional | NFR-CC-00 | Embeddable Version of         | VH         |
| > requirements**   |           | Engagement Cloud              |            |
|                    +-----------+-------------------------------+------------+
|                    | NFR-CC-01 | Multi-Tenant Support          | VH         |
|                    +-----------+-------------------------------+------------+
|                    | NFR-CC-02 | Role-Based Access             | VH         |
|                    +-----------+-------------------------------+------------+
|                    | NFR-CC-03 | Auditing/Change History       | VH         |
|                    +-----------+-------------------------------+------------+
|                    | NFR-CC-04 | Multi-Region Deployment       | VH         |
|                    +-----------+-------------------------------+------------+
|                    | NFR-PI-00 | Fault-Tolerance               | H          |
+--------------------+-----------+-------------------------------+------------+

## Functional Requirements for Control Center (CC)

  ------------------------------------------------------------------------
  **Requirement**          **Description**           **Priority (VH, H,
                                                     L)**
  ------------------------ ------------------------- ---------------------
  **FR-CC-00 Content       Host a catalog of         VH
  Catalog**                engagement artifacts      
                           (templates, automation    
                           programs).                

  **FR-CC-01 Content       Tag engagement artifacts  H
  Tagging**                based on SAP product,     
                           locale, etc.              

  **FR-CC-02 Register      Store registry of         VH
  Event Triggers**         business events (e.g.,    
                           quote creation) mapped to 
                           engagement artifacts.     

  **FR-CC-03 Collect       Store engagement signals  VH
  Signals**                (e.g., delivered).        

  **FR-CC-04 Usage         Provide dashboard for     L
  Monitoring**             usage monitoring and      
                           outcome of engagement.    

  **FR-CC-05 Content       Allow administrators to   VH
  Preview**                review and activate       
                           engagement artifacts.     

  **FR-CC-06 Content       Simulate automation       H
  Simulation**             programs according to     
                           defined conditions.       
  ------------------------------------------------------------------------

## Non-Functional Requirements for Control Center

  ------------------------------------------------------------------------
  **Requirement**          **Description**           **Priority (VH, H,
                                                     L)**
  ------------------------ ------------------------- ---------------------
  **NFR-CC-00 Embeddable   Engagement Cloud must be  VH
  Version of Engagement    embeddable as a module    
  Cloud**                  within SAP products,      
                           enabling integration and  
                           unified user experience.  

  **NFR-CC-01 Multi-Tenant Support multiple          VH
  Support**                customers/tenants with    
                           isolated data and         
                           configuration.            

  **NFR-CC-02 Role-Based   Allow configuration and   VH
  Access**                 access based on user      
                           roles and permissions.    

  **NFR-CC-03              Track all changes and     VH
  Auditing/Change          actions for compliance    
  History**                and review.               

  **NFR-CC-04 Multi-Region The Control Center must   VH
  Deployment**             support deployment across 
                           multiple regions to meet  
                           data residency,           
                           compliance, and           
                           performance requirements. 
  ------------------------------------------------------------------------

## Functional Requirements for SAP LOB Product Integration (PI)

  ------------------------------------------------------------------------
  **Requirement**          **Description**           **Priority (VH, H,
                                                     L)**
  ------------------------ ------------------------- ---------------------
  **FR-PI-00 Event         In‑product UI to define   VH
  Trigger**                when to trigger           
                           (condition) an event and  
                           what to send (template).  

  **FR-PI-01 Send          Support sending           L
  On-Behalf**              on-behalf-of named user.  

  **FR-PI-02 Engagement    Activate, pause, resume,  H
  Event Tracking**         and stop automated        
                           programs.                 

  **FR-PI-03 Engagement    In-product view of        L
  Feed**                   customer signals, e.g.,   
                           quote accepted, sales     
                           order confirmed.          
  ------------------------------------------------------------------------

## Non-Functional Requirements for SAP LOB Product Integration (PI)

  ------------------------------------------------------------------------
  **Requirement**          **Description**           **Priority (VH, H,
                                                     L)**
  ------------------------ ------------------------- ---------------------
  **NFR-PI-00              Tolerate temporary        H
  Fault-Tolerance**        unavailability of Control 
                           Center.                   

  ------------------------------------------------------------------------

# **Possible Solution Approaches**

When integrating Engagement Cloud with SAP products, several
architectural options are available. Each comes with distinct trade-offs
in flexibility, effort, and long-term maintainability.

## Embedded iFrame Integration

**Description:** Run Engagement Cloud as an embedded iFrame within the
SAP product UI.

**Pros:**

- **Fastest time to value:** Minimal integration effort; can quickly
  expose Engagement Cloud features inside SAP products.

**Cons:**

- **Inflexible:** Limited ability to customize user experience or
  integrate deeply with SAP product workflows.

- **Poor extensibility:** Difficult to evolve or adapt as requirements
  change.

- **User experience:** May feel disconnected or inconsistent with SAP
  product UI.

**Summary:** Not recommended except for rapid prototyping or as a
temporary workaround.

## Custom Integration for Each SAP Product

**Description:** Develop an integration for each SAP product, tailoring
Engagement Cloud features to the specific product's APIs and UI.

**Pros:**

- **Maximum flexibility:** Deep integration possible.

- **Optimized user experience:** Can fully align with each SAP product's
  look, feel, and business logic.

**Cons:**

- **High effort and cost:** Requires significant development and
  maintenance for each product.

- **Slower rollout:** Time-consuming to scale across the SAP portfolio.

- **Inconsistent evolution:** Harder to keep integrations aligned as
  Engagement Cloud evolves.

**Summary**: Not recommended because it does not scale.

## Adapter Layer on SAP BTP (Control Center) -- Preferred Option

**Description:** Develop a generic adapter (abstraction layer) running
on SAP Business Technology Platform (BTP), acting as a Control Center
between Engagement Cloud and SAP products.

**Pros:**

- **Generic integration:** One adapter can support all SAP products,
  being a scalable option.

- **Decoupled evolution:** Engagement Cloud and Engagement Services can
  evolve independently; with future changes being transparent to SAP
  products.

- **Flexible UI options:** Can expose Engagement Cloud features via API
  or, if needed, embed specific elements as iFrames within the adapter
  in case of timeline conflicts.

- **Slimmed-down experience:** A dedicated SKU allows for a focused
  version of Engagement Cloud in the Control Center, exposing only
  required capabilities (e.g., predefined templates, automation
  triggers).

- **Customer control:** Engagement Services Control Center can run in
  the customer's subaccount, supporting customer-specific access,
  metering, and billing.

**Cons:**

- **Initial complexity:** Requires careful design of the abstraction
  layer.

- **Further discussion needed:** Metering, billing, and BTP account
  structure implications must be addressed.

**Recommendation:** Proceed with the BTP Adapter approach to implement
the Control Center, our centralized service where configurations and
activations are set per SAP product (see section [Engagement Service
"Control Center"](Control#_Engagement_Service_)). Consider fallback to
iFrame embedding in Adapter for specific features only if API
integration is not feasible within MVP timelines.

# **Closing Summary**

SAP Engagement Cloud for Suite lays the foundation for a unified,
AI-ready engagement layer that works across the entire SAP
portfolio---Sales, Service, S/4, Ariba, SuccessFactors, and beyond. By
centralizing content, configuration, monitoring, and signal collection
in a Control Center and distributing lightweight engagement services
into each SAP product, SAP moves from isolated, line-of-business
communications to coordinated, cross-LOB engagement. The initial 2026
MVP focuses on event-based, product-agnostic services that can scale
over time into autonomous orchestration, Engagement 360 profiles and
insights, and an intelligent Engagement Agent powered by Joule and
Business Data Cloud.

As customers adopt these services, they gain consistent branding, lower
operational effort, and more context-aware interactions with customers,
suppliers, partners, and employees---while SAP gains a differentiated
enterprise footprint, new transactional revenue opportunities, and a
clearer path to demonstrating value through usage and outcome-oriented
dashboards. Engagement Cloud for Suite is therefore not just another CX
capability; it is a strategic layer that turns SAP's end-to-end suite
and data foundation into an always-on engagement engine for the entire
enterprise.

[^1]: Gartner, *Total Experience Increases Customer and Employee
    Engagement*, at: <https://www.gartner.com/en/documents/5884911>
