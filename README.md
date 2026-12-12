# MCP scope demo

This is a small, standalone SonarQube Cloud analysis fixture.

The JavaScript deliberately contains an unused local variable, identical
conditional branches, and an overwritten initial assignment. The goal is to
obtain a real test issue whose status can be changed during a controlled MCP
OAuth experiment. The enabled quality profile determines which issues appear.

Upload only this folder's contents to a dedicated test repository. Import that
repository into your own SonarQube Cloud organization and run its analysis.
No npm installation, application deployment, or external service is required
by the fixture itself.
