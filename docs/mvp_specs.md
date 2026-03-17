# MVP Scope

# Entities

## Message

- A message is an email campaign created in SAP Engagement Cloud (previously SAP Emarsys)  
- Messages may contain personalization tokens.  
  - If message content includes tokens, display them as ui5-tag: [https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/tag-web-component/](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/tag-web-component/)   
  - Personalization Token: Placeholders for contact data fields. When a contact receives an email, they will see information specific to them at the token's location.  
- Messages can be shown as an HTML render preview of their content  
- Message meta information:  
  - Language  
  - Subject Line  
  - From (name)  
  - From (email address)  
  - Preheader  
  - Created By  
  - Created On  
- Messages can be marked as eligible to be used in Engagement Flows  
  - Once marked, the user can select a message from the Engagement Flow creating flow

## Engagement Flow

- Activating / deactivating a flow: The user can activate/deactivate a flow, which allows the flow to be used in the selected Line of Business or not

# Patterns

- Use shellbar: [https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/shell-bar/](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/shell-bar/)   
  - Use the provided SAP logo in /branding/sap\_logo.svg  
  - Use “Orchestration Studio” as Product identifier  
  - Do not include:  
    - Search bar  
  - Include:  
    - Joule: Launches SAP’s AI assistant, Joule.  
    - Notifications  
    - Help  
    - Profile  
- Navigation must use ui5-side-navigation: [https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/side-navigation/](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/side-navigation/)  
- Tables must have filter bars. Utilize [sap.ui](http://sap.ui).comp.filterbar.FilterBar: [https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/filter-bar/](https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/filter-bar/)   
-   
- 

# Navigation

- Dashboard  
- Engagement Flows  
- Library  
  - Messages

# Dashboard

- Active Engagement Flows

# Engagement Flows

- Engagement Flows in table  
- Table must have a filter bar. Columns: Engagement Flow Name, Message Name, Line of Business, Created On, Created By, Status  
  - Status values: Inactive, Active  
  - Line of Business values: Sales Cloud, Services Cloud

## Engagement Flow Actions

- Create  
- Edit  
- Remove  
- Activate / Deactivate

### Create Engagement Flow

- Utilize simple object page and object create fow: [https://www.sap.com/design-system/fiori-design-web/foundations/best-practices/global-patterns/object-handling/manage-simple-objects](https://www.sap.com/design-system/fiori-design-web/foundations/best-practices/global-patterns/object-handling/manage-simple-objects)   
- The user should be able to   
  - Define Engagement Flow name  
  - Select a Line of Business  
    - Values: Sales Cloud, Services Cloud  
  - Select a message  
  - Once selected  
    - Button to open the HTML render of the message  
    - Display meta information

### Edit Engagement Flow

- Utilize simple object page  
- User can change:  
  - Engagement Flow name  
  - Change Line of Business  
  - Change selected message

### Remove Engagement Flow

- Remove Engagement Flow  
- The contained message should remain untouched

### Activate / Deactivate Engagement Flow

- User can activate / deactivate a flow both from the table and the object page


# Library

## Messages

* Messages in table  
* Columns: Message Name, Created On, Created By, Status, Flow Eligibility  
  * Status values: In Use, Not In Use  
  * Flow Eligibility values: Eligible, Not Eligible

### Message Actions

- Marks As Eligible  
- Create Engagement Flow from message