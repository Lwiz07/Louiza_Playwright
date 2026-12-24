Feature: Login
   Scenario: Successful  login 
      Given I am on the login page
      When I enter my username "standard_user"
      And I enter my password "secret_sauce"
      And I click on the login button
      Then I should see the products page

   Scenario: Failure login
      Given I am on the login page
      When I enter my username "locked_out_user"
      And I enter my password "secret_sauce"
      And I click on the login button
      Then I should see the message error "Epic sadface: Sorry, this user has been locked out."
