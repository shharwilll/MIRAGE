# MIRAGE: Project Synopsis

## 1. Title
**MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System**

## 2. Abstract
Modern social engineering tactics, particularly phishing, exploit human psychology to bypass technical defenses. Traditional cyber awareness training is often passive and fails to offer hands-on analytical environments. This project introduces MIRAGE (Mocked Interaction Risk Analysis and Guided Education), a defensive, awareness-focused educational system. MIRAGE features rule-based risk scoring engines for emails and URLs alongside interactive sandbox simulations. It teaches users how to recognize red flags in a completely safe, controlled setting, providing detailed explanations to reinforce learning without deploying harmful infrastructure.

## 3. Introduction
In an era of remote work and digital communication, digital trust is constantly challenged. MIRAGE is designed to serve as an interactive, explainable, and ethical framework for analyzing phishing threats and educating users. It acts as a training workspace where users learn to identify visual spoofing and semantic triggers under controlled conditions.

## 4. Problem Statement
Traditional cybersecurity awareness tools either rely on simple MCQ tests that fail to simulate realistic analysis or employ live simulated campaigns that risk alienating and frustating employees. A missing middle is a safe, explainable analysis environment where users can submit suspicious texts or URLs, receive real-time heuristics reports, and practice safely in mock scenario labs without risking credentials or systems.

## 5. Objectives
* Create an explainable risk scoring system for simulated emails and URLs.
* Implement an interactive simulated inbox workspace (Simulation Lab) with safe, fictional scenarios.
* Provide immediate educational feedback explaining threat indicators (red flags).
* Supply administrators with aggregated, mock-metrics analysis dashboards.
* Complete an academically rigorous, documented codebase for evaluation.

## 6. Scope
* **Included**: A React-based web interface, FastAPI backend, local rule-based heuristic parser, and sandbox mock email client interface.
* **Excluded**: Real email transmission systems, password gathering portals, automated scanner integrations that touch real production assets.

## 7. Tools and Technologies
* **Frontend**: React, Tailwind CSS, Lucide React (Icons), Recharts (Dashboard visualization).
* **Backend**: Python FastAPI, Pydantic, Uvicorn.
* **Data**: Local JSON structures / SQLite.

## 8. Methodology
1. **Research & Heuristics Mapping**: Define red flags (e.g. domain spoofing, urgency indicators).
2. **Rule-Based Scoring Design**: Code parsing algorithms for email headers, bodies, and URLs.
3. **Simulation Lab Formulation**: Draft educational, fictional training scenarios.
4. **Development**: Setup FastAPI REST APIs and React modular components.
5. **Evaluation & Verification**: Execute unit tests and log all project decisions.

## 9. Expected Outcome
A robust, aesthetic, and fully local web application displaying two analyzer tools, an interactive sandbox lab, and an analytical dashboard, complete with an evaluation-ready structure and project log.

## 10. Future Scope
* Integration of machine learning models for risk heuristics (explainable AI).
* Exporting performance data in standard formats (CSV/JSON) for LMS (Learning Management Systems).
* Multi-language support for international digital trust training.
