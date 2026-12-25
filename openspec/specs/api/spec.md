# api Specification

## Purpose

What practice-letters promises to every program and every person that calls it.

## Requirements

### Requirement: It says what it is for

`GET /` SHALL answer with the name of the app and its purpose.

#### Scenario: Somebody asks what it is

- **WHEN** somebody calls `GET /`
- **THEN** the answer holds the name of the app and the purpose that stands in `app.yaml`

### Requirement: It greets

`GET /hello/<name>` SHALL greet whoever is named.

#### Scenario: Yuki says hello

- **WHEN** somebody calls `GET /hello/Yuki`
- **THEN** the answer is `Hello, Yuki`
