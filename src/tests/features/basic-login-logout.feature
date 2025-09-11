
Feature: This feature tests basic login and logout functionality

  Scenario: User can log in and log out successfully
    Given the user navigates to the login page
    When the user tries to login
    Then the user should be logged in succesfully and land on inner page
    Then the user logs out
    Then the user should be logged out successfully and land on login page
    