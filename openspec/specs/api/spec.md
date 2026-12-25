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

### Requirement: It has words for a practice

`GET /words` SHALL answer with words from old packages, so that our agents have something to do here.

#### Scenario: A letter begins with a large letter

- **WHEN** somebody calls `GET /words`
- **THEN** `file` is `letter_pdf_for_ines`

### Requirement: It says how large a letter is

`GET /size/<bytes>` SHALL answer with a size that people can read, and say so when it was given no number.

#### Scenario: Somebody asks how large a letter is

- **WHEN** somebody calls `GET /size/1536`
- **THEN** `size` is `1.5KB`

#### Scenario: A size that is no number

- **WHEN** somebody calls `GET /size/large`
- **THEN** `size` is `not a number`
