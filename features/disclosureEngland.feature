Feature: Test disclosure for England

Background:
  Given the user is logged in to scouts application

@disclosureEngland
  Scenario: Verify that team leader should able to raise a request for disclosure check for the Atlantic members
  When the user adds a 'Team Member' to teams for country 'ENGLAND'
  And the new user registers himself
  And the user searches the newly registered user and raises a disclosure request
  Then disclosure request should be raised successfully for the member
  And the user logs in to CRM and searches for the member by membership number and the user updates the role status to Full in CRM for the member
