const writtenPrompts = [
  {
    "courseCode": "CSS 201",
    "title": "Criminal procedure and fair trial",
    "format": "Essay · 250–400 words",
    "question": "Explain the major stages of a criminal case in Nigeria, from the reporting or discovery of an alleged offence to the determination of the case in court. In your answer, discuss why procedural safeguards are important.",
    "guide": "Organise your answer chronologically. Explain the role of relevant institutions, distinguish investigation from prosecution and trial, and discuss safeguards such as presumption of innocence and fair hearing. Check the exact statutory provisions in your course materials.",
    "id": "CSS201-01"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police service and professionalism",
    "format": "Essay · 250–400 words",
    "question": "Discuss the qualities of a professional police service and explain how accountability, discipline and respect for citizens' rights can improve public confidence.",
    "guide": "Define police professionalism, then explain integrity, impartiality, competence, accountability and lawful conduct. Use practical examples and finish by linking professionalism to public trust.",
    "id": "CSS203-01"
  },
  {
    "courseCode": "CSS 205",
    "title": "Police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Examine the importance of police-community relations in crime prevention. Identify challenges that may weaken cooperation and suggest practical ways to improve trust.",
    "guide": "Start with a clear definition. Discuss information-sharing, legitimacy and community participation; then address mistrust, misconduct or poor communication. Offer realistic improvements.",
    "id": "CSS205-01"
  },
  {
    "courseCode": "CSS 207",
    "title": "Sociological explanations of crime",
    "format": "Essay · 250–400 words",
    "question": "Explain how social environment and social institutions can influence crime and delinquency. Use at least two sociological perspectives or concepts in your discussion.",
    "guide": "Define crime and delinquency in context. Explain relevant concepts from your lectures, show how family, peers, education, neighbourhood or inequality may matter, and provide examples.",
    "id": "CSS207-01"
  },
  {
    "courseCode": "CSS 209",
    "title": "Corruption and financial crimes",
    "format": "Essay · 250–400 words",
    "question": "Discuss the causes and consequences of corruption in society and evaluate measures that can help prevent and control corruption and financial crimes.",
    "guide": "Separate causes from consequences. Discuss institutional, economic and social factors, then explain prevention, detection, enforcement, transparency and accountability.",
    "id": "CSS209-01"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Principles of security practice and management",
    "format": "Essay · 250–400 words",
    "question": "Describe the security management process and explain how risk assessment, security planning, implementation and evaluation work together to protect people, property and information.",
    "guide": "Structure the answer around the management cycle: identify assets and threats, assess risks, select controls, implement plans, monitor outcomes and improve. Include a simple organisational example.",
    "id": "CSS211CSS213-01"
  },
  {
    "courseCode": "CSS 219",
    "title": "Intelligence and investigation management",
    "format": "Essay · 250–400 words",
    "question": "Explain the intelligence cycle and discuss the importance of reliable sources, analysis and dissemination in supporting sound security decisions.",
    "guide": "Describe direction, collection, processing, analysis and dissemination. Explain source evaluation and the difference between raw information and assessed intelligence.",
    "id": "CSS219-01"
  },
  {
    "courseCode": "CSS 221",
    "title": "Theoretical perspectives on security studies",
    "format": "Compare and contrast · 250–400 words",
    "question": "Compare the realist and liberal perspectives on international security. Explain how each perspective understands the causes of insecurity and the possibilities for cooperation.",
    "guide": "Introduce both perspectives, compare their assumptions about actors, power and institutions, and use a clear paragraph for similarities and differences. End with a balanced conclusion.",
    "id": "CSS221-01"
  },
  {
    "courseCode": "CSS 223",
    "title": "Democracy and security-sector governance",
    "format": "Essay · 250–400 words",
    "question": "Discuss the principles of democratic governance of the security sector and explain the roles of civilian oversight, transparency and accountability.",
    "guide": "Define security-sector governance. Explain constitutional civilian authority, legislative and judicial oversight, lawful conduct, transparency and mechanisms for complaints or review.",
    "id": "CSS223-01"
  },
  {
    "courseCode": "FSS 101",
    "title": "Mathematics for the social sciences",
    "format": "Worked solution · show every step",
    "question": "A survey records the weekly transport expenses of five students as ₦2,000, ₦2,500, ₦3,000, ₦3,500 and ₦4,000. Calculate (a) the mean, (b) the median, and (c) the range. Show your calculations and briefly interpret the mean.",
    "guide": "Write the formula before substituting values. Show the total and division for the mean, arrange the values before identifying the median, and subtract the smallest value from the largest for the range. Include units.",
    "id": "FSS101-01"
  },
  {
    "courseCode": "SOC 205",
    "title": "Social inequality",
    "format": "Essay · 250–400 words",
    "question": "Explain the meaning and major dimensions of social inequality. Discuss how education and social class can influence life chances and social mobility.",
    "guide": "Define social inequality and distinguish relevant dimensions such as income, wealth, status and power. Explain education and class as influences, then discuss mobility and barriers.",
    "id": "SOC205-01"
  },
  {
    "courseCode": "SOC 211",
    "title": "The military and the state",
    "format": "Essay · 250–400 words",
    "question": "Examine the relationship between the military and the state in a democratic society. Discuss civilian control, military professionalism and accountability.",
    "guide": "Explain the military's constitutional role, the principle of civilian supremacy, professional non-partisanship and oversight. Conclude with why these principles matter to democracy.",
    "id": "SOC211-01"
  },
  {
    "courseCode": "SOC 207",
    "title": "Introduction to population analysis",
    "format": "Short essay · 200–300 words",
    "question": "Explain the main components of population change and show how fertility, mortality and migration affect the size and structure of a population.",
    "guide": "Define each component clearly. Explain natural increase and net migration, and use a simple example to show how the components combine to change population size.",
    "id": "SOC207-01"
  },
  {
    "courseCode": "PCS 207",
    "title": "Conflict and war in a global context",
    "format": "Essay · 250–400 words",
    "question": "Discuss major causes of contemporary conflict and evaluate the roles of diplomacy, mediation and international organisations in conflict resolution and peacebuilding.",
    "guide": "Organise causes into political, economic, social or identity-related factors. Distinguish conflict prevention, peacemaking, peacekeeping and peacebuilding where relevant.",
    "id": "PCS207-01"
  },
  {
    "courseCode": "CSS 215",
    "title": "Traffic criminology and road safety",
    "format": "Essay · 250–400 words",
    "question": "Discuss the importance of traffic legislation and effective administration in promoting road safety in Nigeria. Include examples of common violations and preventive measures.",
    "guide": "Explain why traffic rules exist. Discuss enforcement, road-user education, vehicle roadworthiness, infrastructure and fair administration. Use examples without assuming every crash has one cause.",
    "id": "CSS215-01"
  },
  {
    "courseCode": "CSS 217",
    "title": "Sociology of punishment and corrections",
    "format": "Essay · 250–400 words",
    "question": "Explain the major aims of punishment and discuss how correctional programmes can support rehabilitation and reintegration into society.",
    "guide": "Explain deterrence, retribution, incapacitation and rehabilitation as taught in your course. Discuss education, skills, counselling and post-release support, noting that approaches may have limitations.",
    "id": "CSS217-01"
  },
  {
    "courseCode": "CSS 213",
    "title": "Comparative national security policy and strategy",
    "format": "Essay · 250–400 words",
    "question": "Explain the difference between national security policy and national security strategy. Discuss why states assess threats and coordinate diplomatic, economic and defence instruments.",
    "guide": "Define policy as broad direction and strategy as the coordinated means of pursuing objectives. Explain threat assessment, national interests, prioritisation and implementation.",
    "id": "CSS213-01"
  },
  {
    "courseCode": "CSS 201",
    "title": "Sources and classification of Nigerian criminal law",
    "format": "Essay · 250–400 words",
    "question": "Explain sources and classification of nigerian criminal law in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-02"
  },
  {
    "courseCode": "CSS 201",
    "title": "Jurisdiction of criminal courts",
    "format": "Essay · 250–400 words",
    "question": "Discuss jurisdiction of criminal courts in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-03"
  },
  {
    "courseCode": "CSS 201",
    "title": "The role of the police in criminal proceedings",
    "format": "Essay · 250–400 words",
    "question": "Examine the role of the police in criminal proceedings in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-04"
  },
  {
    "courseCode": "CSS 201",
    "title": "The role of the prosecution",
    "format": "Essay · 250–400 words",
    "question": "Analyse the role of the prosecution in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-05"
  },
  {
    "courseCode": "CSS 201",
    "title": "The role and powers of defence counsel",
    "format": "Essay · 250–400 words",
    "question": "Explain the role and powers of defence counsel in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-06"
  },
  {
    "courseCode": "CSS 201",
    "title": "Arrest with and without a warrant",
    "format": "Essay · 250–400 words",
    "question": "Discuss arrest with and without a warrant in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-07"
  },
  {
    "courseCode": "CSS 201",
    "title": "Search and seizure in criminal investigations",
    "format": "Essay · 250–400 words",
    "question": "Examine search and seizure in criminal investigations in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-08"
  },
  {
    "courseCode": "CSS 201",
    "title": "Rights of an arrested person",
    "format": "Essay · 250–400 words",
    "question": "Analyse rights of an arrested person in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-09"
  },
  {
    "courseCode": "CSS 201",
    "title": "Bail and the principles governing its grant",
    "format": "Essay · 250–400 words",
    "question": "Explain bail and the principles governing its grant in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-10"
  },
  {
    "courseCode": "CSS 201",
    "title": "First information reports and criminal complaints",
    "format": "Essay · 250–400 words",
    "question": "Discuss first information reports and criminal complaints in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-11"
  },
  {
    "courseCode": "CSS 201",
    "title": "Investigation and the gathering of evidence",
    "format": "Essay · 250–400 words",
    "question": "Examine investigation and the gathering of evidence in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-12"
  },
  {
    "courseCode": "CSS 201",
    "title": "The decision to prosecute",
    "format": "Essay · 250–400 words",
    "question": "Analyse the decision to prosecute in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-13"
  },
  {
    "courseCode": "CSS 201",
    "title": "Charge sheets and framing of charges",
    "format": "Essay · 250–400 words",
    "question": "Explain charge sheets and framing of charges in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-14"
  },
  {
    "courseCode": "CSS 201",
    "title": "Arraignment and the taking of a plea",
    "format": "Essay · 250–400 words",
    "question": "Discuss arraignment and the taking of a plea in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-15"
  },
  {
    "courseCode": "CSS 201",
    "title": "Plea bargaining and its safeguards",
    "format": "Essay · 250–400 words",
    "question": "Examine plea bargaining and its safeguards in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-16"
  },
  {
    "courseCode": "CSS 201",
    "title": "The burden and standard of proof",
    "format": "Essay · 250–400 words",
    "question": "Analyse the burden and standard of proof in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-17"
  },
  {
    "courseCode": "CSS 201",
    "title": "Admissibility and relevance of evidence",
    "format": "Essay · 250–400 words",
    "question": "Explain admissibility and relevance of evidence in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-18"
  },
  {
    "courseCode": "CSS 201",
    "title": "Confessions and voluntariness",
    "format": "Essay · 250–400 words",
    "question": "Discuss confessions and voluntariness in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-19"
  },
  {
    "courseCode": "CSS 201",
    "title": "Witness examination and cross-examination",
    "format": "Essay · 250–400 words",
    "question": "Examine witness examination and cross-examination in the context of Nigerian Criminal Procedure and Evidence Act I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the relevant legal concepts, explain the applicable procedure and identify the institutions involved. Distinguish general principles from rules that depend on a particular statute or court. Use Nigerian examples and verify statutory sections against your lecturer's notes.",
    "id": "CSS201-20"
  },
  {
    "courseCode": "CSS 203",
    "title": "Historical development of policing in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Explain historical development of policing in nigeria in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-02"
  },
  {
    "courseCode": "CSS 203",
    "title": "The amalgamation and development of the Nigeria P...",
    "format": "Essay · 250–400 words",
    "question": "Discuss the amalgamation and development of the nigeria police force in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-03"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police organisation and command structure",
    "format": "Essay · 250–400 words",
    "question": "Examine police organisation and command structure in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-04"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police powers and their legal limits",
    "format": "Essay · 250–400 words",
    "question": "Analyse police powers and their legal limits in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-05"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police duties in crime prevention",
    "format": "Essay · 250–400 words",
    "question": "Explain police duties in crime prevention in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-06"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police duties in criminal investigation",
    "format": "Essay · 250–400 words",
    "question": "Discuss police duties in criminal investigation in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-07"
  },
  {
    "courseCode": "CSS 203",
    "title": "Professional ethics and integrity in policing",
    "format": "Essay · 250–400 words",
    "question": "Examine professional ethics and integrity in policing in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-08"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police discretion and decision-making",
    "format": "Essay · 250–400 words",
    "question": "Analyse police discretion and decision-making in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-09"
  },
  {
    "courseCode": "CSS 203",
    "title": "Use of force and proportionality",
    "format": "Essay · 250–400 words",
    "question": "Explain use of force and proportionality in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-10"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police accountability and disciplinary procedures",
    "format": "Essay · 250–400 words",
    "question": "Discuss police accountability and disciplinary procedures in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-11"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police corruption and misconduct",
    "format": "Essay · 250–400 words",
    "question": "Examine police corruption and misconduct in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-12"
  },
  {
    "courseCode": "CSS 203",
    "title": "Human rights and policing",
    "format": "Essay · 250–400 words",
    "question": "Analyse human rights and policing in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-13"
  },
  {
    "courseCode": "CSS 203",
    "title": "Gender and diversity in police service",
    "format": "Essay · 250–400 words",
    "question": "Explain gender and diversity in police service in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-14"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police training and professional development",
    "format": "Essay · 250–400 words",
    "question": "Discuss police training and professional development in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-15"
  },
  {
    "courseCode": "CSS 203",
    "title": "Leadership and supervision in police organisations",
    "format": "Essay · 250–400 words",
    "question": "Examine leadership and supervision in police organisations in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-16"
  },
  {
    "courseCode": "CSS 203",
    "title": "Community policing in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Analyse community policing in nigeria in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-17"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police-public complaints and redress",
    "format": "Essay · 250–400 words",
    "question": "Explain police-public complaints and redress in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-18"
  },
  {
    "courseCode": "CSS 203",
    "title": "Police reform and public confidence",
    "format": "Essay · 250–400 words",
    "question": "Discuss police reform and public confidence in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-19"
  },
  {
    "courseCode": "CSS 203",
    "title": "Contemporary challenges facing the Nigeria Police...",
    "format": "Essay · 250–400 words",
    "question": "Examine contemporary challenges facing the nigeria police force in the context of Case Studies in Police Service I. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the concept, its development and its practical application in the Nigeria Police Force. Address legal authority, professional standards, operational challenges and accountability. Support your discussion with relevant Nigerian examples.",
    "id": "CSS203-20"
  },
  {
    "courseCode": "CSS 205",
    "title": "Meaning and principles of police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and principles of police-community relations in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-02"
  },
  {
    "courseCode": "CSS 205",
    "title": "The history and development of community policing",
    "format": "Essay · 250–400 words",
    "question": "Discuss the history and development of community policing in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-03"
  },
  {
    "courseCode": "CSS 205",
    "title": "Public trust and police legitimacy",
    "format": "Essay · 250–400 words",
    "question": "Examine public trust and police legitimacy in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-04"
  },
  {
    "courseCode": "CSS 205",
    "title": "Community participation in crime prevention",
    "format": "Essay · 250–400 words",
    "question": "Analyse community participation in crime prevention in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-05"
  },
  {
    "courseCode": "CSS 205",
    "title": "Partnerships between police and local communities",
    "format": "Essay · 250–400 words",
    "question": "Explain partnerships between police and local communities in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-06"
  },
  {
    "courseCode": "CSS 205",
    "title": "Problem-oriented policing",
    "format": "Essay · 250–400 words",
    "question": "Discuss problem-oriented policing in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-07"
  },
  {
    "courseCode": "CSS 205",
    "title": "The SARA problem-solving model",
    "format": "Essay · 250–400 words",
    "question": "Examine the sara problem-solving model in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-08"
  },
  {
    "courseCode": "CSS 205",
    "title": "Communication and information sharing",
    "format": "Essay · 250–400 words",
    "question": "Analyse communication and information sharing in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-09"
  },
  {
    "courseCode": "CSS 205",
    "title": "Police-public cooperation in investigations",
    "format": "Essay · 250–400 words",
    "question": "Explain police-public cooperation in investigations in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-10"
  },
  {
    "courseCode": "CSS 205",
    "title": "Social media and police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Discuss social media and police-community relations in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-11"
  },
  {
    "courseCode": "CSS 205",
    "title": "Cultural diversity and policing",
    "format": "Essay · 250–400 words",
    "question": "Examine cultural diversity and policing in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-12"
  },
  {
    "courseCode": "CSS 205",
    "title": "Youth engagement and crime prevention",
    "format": "Essay · 250–400 words",
    "question": "Analyse youth engagement and crime prevention in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-13"
  },
  {
    "courseCode": "CSS 205",
    "title": "The role of traditional and community leaders",
    "format": "Essay · 250–400 words",
    "question": "Explain the role of traditional and community leaders in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-14"
  },
  {
    "courseCode": "CSS 205",
    "title": "Causes of mistrust between police and citizens",
    "format": "Essay · 250–400 words",
    "question": "Discuss causes of mistrust between police and citizens in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-15"
  },
  {
    "courseCode": "CSS 205",
    "title": "Police misconduct and its effect on legitimacy",
    "format": "Essay · 250–400 words",
    "question": "Examine police misconduct and its effect on legitimacy in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-16"
  },
  {
    "courseCode": "CSS 205",
    "title": "Accountability and complaint mechanisms",
    "format": "Essay · 250–400 words",
    "question": "Analyse accountability and complaint mechanisms in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-17"
  },
  {
    "courseCode": "CSS 205",
    "title": "Community safety partnerships",
    "format": "Essay · 250–400 words",
    "question": "Explain community safety partnerships in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-18"
  },
  {
    "courseCode": "CSS 205",
    "title": "Evaluating community policing programmes",
    "format": "Essay · 250–400 words",
    "question": "Discuss evaluating community policing programmes in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-19"
  },
  {
    "courseCode": "CSS 205",
    "title": "Strategies for rebuilding public confidence",
    "format": "Essay · 250–400 words",
    "question": "Examine strategies for rebuilding public confidence in the context of Police-Community Relations. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the central concept, explain how it affects trust and crime prevention, and analyse the roles of police, residents and community institutions. Include practical Nigerian examples and realistic recommendations.",
    "id": "CSS205-20"
  },
  {
    "courseCode": "CSS 207",
    "title": "The sociological meaning of crime and deviance",
    "format": "Essay · 250–400 words",
    "question": "Explain the sociological meaning of crime and deviance in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-02"
  },
  {
    "courseCode": "CSS 207",
    "title": "The social construction of crime",
    "format": "Essay · 250–400 words",
    "question": "Discuss the social construction of crime in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-03"
  },
  {
    "courseCode": "CSS 207",
    "title": "Classical and positivist explanations of crime",
    "format": "Essay · 250–400 words",
    "question": "Examine classical and positivist explanations of crime in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-04"
  },
  {
    "courseCode": "CSS 207",
    "title": "Differential association theory",
    "format": "Essay · 250–400 words",
    "question": "Analyse differential association theory in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-05"
  },
  {
    "courseCode": "CSS 207",
    "title": "Social learning theory",
    "format": "Essay · 250–400 words",
    "question": "Explain social learning theory in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-06"
  },
  {
    "courseCode": "CSS 207",
    "title": "Strain and anomie theories",
    "format": "Essay · 250–400 words",
    "question": "Discuss strain and anomie theories in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-07"
  },
  {
    "courseCode": "CSS 207",
    "title": "Merton's modes of adaptation",
    "format": "Essay · 250–400 words",
    "question": "Examine merton's modes of adaptation in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-08"
  },
  {
    "courseCode": "CSS 207",
    "title": "Social disorganisation theory",
    "format": "Essay · 250–400 words",
    "question": "Analyse social disorganisation theory in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-09"
  },
  {
    "courseCode": "CSS 207",
    "title": "Labelling theory and primary deviance",
    "format": "Essay · 250–400 words",
    "question": "Explain labelling theory and primary deviance in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-10"
  },
  {
    "courseCode": "CSS 207",
    "title": "Secondary deviance and stigma",
    "format": "Essay · 250–400 words",
    "question": "Discuss secondary deviance and stigma in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-11"
  },
  {
    "courseCode": "CSS 207",
    "title": "Control and social bond theories",
    "format": "Essay · 250–400 words",
    "question": "Examine control and social bond theories in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-12"
  },
  {
    "courseCode": "CSS 207",
    "title": "Conflict and Marxist perspectives on crime",
    "format": "Essay · 250–400 words",
    "question": "Analyse conflict and marxist perspectives on crime in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-13"
  },
  {
    "courseCode": "CSS 207",
    "title": "Subculture theories of delinquency",
    "format": "Essay · 250–400 words",
    "question": "Explain subculture theories of delinquency in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-14"
  },
  {
    "courseCode": "CSS 207",
    "title": "Family structure and juvenile delinquency",
    "format": "Essay · 250–400 words",
    "question": "Discuss family structure and juvenile delinquency in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-15"
  },
  {
    "courseCode": "CSS 207",
    "title": "Peer groups and youth offending",
    "format": "Essay · 250–400 words",
    "question": "Examine peer groups and youth offending in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-16"
  },
  {
    "courseCode": "CSS 207",
    "title": "Poverty, inequality and crime",
    "format": "Essay · 250–400 words",
    "question": "Analyse poverty, inequality and crime in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-17"
  },
  {
    "courseCode": "CSS 207",
    "title": "Urbanisation and crime patterns",
    "format": "Essay · 250–400 words",
    "question": "Explain urbanisation and crime patterns in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-18"
  },
  {
    "courseCode": "CSS 207",
    "title": "Gender and the sociology of crime",
    "format": "Essay · 250–400 words",
    "question": "Discuss gender and the sociology of crime in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-19"
  },
  {
    "courseCode": "CSS 207",
    "title": "The role of social institutions in social control",
    "format": "Essay · 250–400 words",
    "question": "Examine the role of social institutions in social control in the context of The Sociology of Crime and Delinquency. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the theory or concept, identify its major assumptions, explain how it accounts for crime or delinquency, and apply it to a relevant social situation. Where appropriate, compare it with another sociological explanation.",
    "id": "CSS207-20"
  },
  {
    "courseCode": "CSS 209",
    "title": "Meaning and forms of corruption",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and forms of corruption in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-02"
  },
  {
    "courseCode": "CSS 209",
    "title": "Petty corruption and grand corruption",
    "format": "Essay · 250–400 words",
    "question": "Discuss petty corruption and grand corruption in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-03"
  },
  {
    "courseCode": "CSS 209",
    "title": "Causes of corruption in public institutions",
    "format": "Essay · 250–400 words",
    "question": "Examine causes of corruption in public institutions in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-04"
  },
  {
    "courseCode": "CSS 209",
    "title": "Economic and social consequences of corruption",
    "format": "Essay · 250–400 words",
    "question": "Analyse economic and social consequences of corruption in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-05"
  },
  {
    "courseCode": "CSS 209",
    "title": "Bribery and abuse of public office",
    "format": "Essay · 250–400 words",
    "question": "Explain bribery and abuse of public office in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-06"
  },
  {
    "courseCode": "CSS 209",
    "title": "Embezzlement and misappropriation of funds",
    "format": "Essay · 250–400 words",
    "question": "Discuss embezzlement and misappropriation of funds in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-07"
  },
  {
    "courseCode": "CSS 209",
    "title": "Money laundering and its stages",
    "format": "Essay · 250–400 words",
    "question": "Examine money laundering and its stages in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-08"
  },
  {
    "courseCode": "CSS 209",
    "title": "Advance-fee fraud and cyber-enabled financial crime",
    "format": "Essay · 250–400 words",
    "question": "Analyse advance-fee fraud and cyber-enabled financial crime in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-09"
  },
  {
    "courseCode": "CSS 209",
    "title": "Identity theft and financial fraud",
    "format": "Essay · 250–400 words",
    "question": "Explain identity theft and financial fraud in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-10"
  },
  {
    "courseCode": "CSS 209",
    "title": "Procurement fraud and contract inflation",
    "format": "Essay · 250–400 words",
    "question": "Discuss procurement fraud and contract inflation in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-11"
  },
  {
    "courseCode": "CSS 209",
    "title": "Tax evasion and illicit financial flows",
    "format": "Essay · 250–400 words",
    "question": "Examine tax evasion and illicit financial flows in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-12"
  },
  {
    "courseCode": "CSS 209",
    "title": "The role of financial intelligence",
    "format": "Essay · 250–400 words",
    "question": "Analyse the role of financial intelligence in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-13"
  },
  {
    "courseCode": "CSS 209",
    "title": "Anti-corruption institutions in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Explain anti-corruption institutions in nigeria in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-14"
  },
  {
    "courseCode": "CSS 209",
    "title": "Investigation and prosecution of financial crimes",
    "format": "Essay · 250–400 words",
    "question": "Discuss investigation and prosecution of financial crimes in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-15"
  },
  {
    "courseCode": "CSS 209",
    "title": "Asset tracing, recovery and forfeiture",
    "format": "Essay · 250–400 words",
    "question": "Examine asset tracing, recovery and forfeiture in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-16"
  },
  {
    "courseCode": "CSS 209",
    "title": "Whistleblowing and protection of informants",
    "format": "Essay · 250–400 words",
    "question": "Analyse whistleblowing and protection of informants in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-17"
  },
  {
    "courseCode": "CSS 209",
    "title": "Transparency and accountability mechanisms",
    "format": "Essay · 250–400 words",
    "question": "Explain transparency and accountability mechanisms in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-18"
  },
  {
    "courseCode": "CSS 209",
    "title": "International cooperation against financial crime",
    "format": "Essay · 250–400 words",
    "question": "Discuss international cooperation against financial crime in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-19"
  },
  {
    "courseCode": "CSS 209",
    "title": "Preventive strategies and ethics in public service",
    "format": "Essay · 250–400 words",
    "question": "Examine preventive strategies and ethics in public service in the context of Corruption and Financial Crimes. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the offence or issue, explain its causes and methods, analyse its effects on individuals, institutions and the economy, and discuss relevant prevention, investigation or enforcement measures in Nigeria.",
    "id": "CSS209-20"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Meaning and scope of security management",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and scope of security management in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-02"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "The principles of security practice",
    "format": "Essay · 250–400 words",
    "question": "Discuss the principles of security practice in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-03"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Security surveys and inspections",
    "format": "Essay · 250–400 words",
    "question": "Examine security surveys and inspections in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-04"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Threat, vulnerability and risk assessment",
    "format": "Essay · 250–400 words",
    "question": "Analyse threat, vulnerability and risk assessment in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-05"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Physical security measures and access control",
    "format": "Essay · 250–400 words",
    "question": "Explain physical security measures and access control in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-06"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Personnel security and vetting",
    "format": "Essay · 250–400 words",
    "question": "Discuss personnel security and vetting in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-07"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Information and document security",
    "format": "Essay · 250–400 words",
    "question": "Examine information and document security in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-08"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Key control and visitor management",
    "format": "Essay · 250–400 words",
    "question": "Analyse key control and visitor management in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-09"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Guard force organisation and supervision",
    "format": "Essay · 250–400 words",
    "question": "Explain guard force organisation and supervision in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-10"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Security patrols and guard tour systems",
    "format": "Essay · 250–400 words",
    "question": "Discuss security patrols and guard tour systems in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-11"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "CCTV and electronic security systems",
    "format": "Essay · 250–400 words",
    "question": "Examine cctv and electronic security systems in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-12"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Emergency planning and incident response",
    "format": "Essay · 250–400 words",
    "question": "Analyse emergency planning and incident response in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-13"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Fire prevention and safety management",
    "format": "Essay · 250–400 words",
    "question": "Explain fire prevention and safety management in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-14"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Business continuity and disaster recovery",
    "format": "Essay · 250–400 words",
    "question": "Discuss business continuity and disaster recovery in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-15"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Security policies, procedures and post orders",
    "format": "Essay · 250–400 words",
    "question": "Examine security policies, procedures and post orders in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-16"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Security budgeting and resource allocation",
    "format": "Essay · 250–400 words",
    "question": "Analyse security budgeting and resource allocation in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-17"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Security audits and performance evaluation",
    "format": "Essay · 250–400 words",
    "question": "Explain security audits and performance evaluation in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-18"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Ethics and legal responsibilities of security per...",
    "format": "Essay · 250–400 words",
    "question": "Discuss ethics and legal responsibilities of security personnel in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-19"
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "title": "Integrated security planning for an organisation",
    "format": "Essay · 250–400 words",
    "question": "Examine integrated security planning for an organisation in the context of Principles of Security Practice and Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the security principle or process, identify its objectives and key components, and apply it to an organisational security situation. Discuss practical benefits, limitations and professional responsibilities.",
    "id": "CSS211CSS213-20"
  },
  {
    "courseCode": "CSS 219",
    "title": "Meaning, nature and purpose of intelligence",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning, nature and purpose of intelligence in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-02"
  },
  {
    "courseCode": "CSS 219",
    "title": "The stages of the intelligence cycle",
    "format": "Essay · 250–400 words",
    "question": "Discuss the stages of the intelligence cycle in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-03"
  },
  {
    "courseCode": "CSS 219",
    "title": "Direction and requirements for intelligence",
    "format": "Essay · 250–400 words",
    "question": "Examine direction and requirements for intelligence in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-04"
  },
  {
    "courseCode": "CSS 219",
    "title": "Human intelligence and source handling",
    "format": "Essay · 250–400 words",
    "question": "Analyse human intelligence and source handling in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-05"
  },
  {
    "courseCode": "CSS 219",
    "title": "Open-source intelligence collection",
    "format": "Essay · 250–400 words",
    "question": "Explain open-source intelligence collection in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-06"
  },
  {
    "courseCode": "CSS 219",
    "title": "Surveillance and other collection methods",
    "format": "Essay · 250–400 words",
    "question": "Discuss surveillance and other collection methods in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-07"
  },
  {
    "courseCode": "CSS 219",
    "title": "Source evaluation and information reliability",
    "format": "Essay · 250–400 words",
    "question": "Examine source evaluation and information reliability in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-08"
  },
  {
    "courseCode": "CSS 219",
    "title": "Validation and corroboration of information",
    "format": "Essay · 250–400 words",
    "question": "Analyse validation and corroboration of information in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-09"
  },
  {
    "courseCode": "CSS 219",
    "title": "Intelligence processing and collation",
    "format": "Essay · 250–400 words",
    "question": "Explain intelligence processing and collation in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-10"
  },
  {
    "courseCode": "CSS 219",
    "title": "Analytical reasoning and inference",
    "format": "Essay · 250–400 words",
    "question": "Discuss analytical reasoning and inference in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-11"
  },
  {
    "courseCode": "CSS 219",
    "title": "Strategic, operational and tactical intelligence",
    "format": "Essay · 250–400 words",
    "question": "Examine strategic, operational and tactical intelligence in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-12"
  },
  {
    "courseCode": "CSS 219",
    "title": "Intelligence reports and briefing techniques",
    "format": "Essay · 250–400 words",
    "question": "Analyse intelligence reports and briefing techniques in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-13"
  },
  {
    "courseCode": "CSS 219",
    "title": "Dissemination and the need-to-know principle",
    "format": "Essay · 250–400 words",
    "question": "Explain dissemination and the need-to-know principle in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-14"
  },
  {
    "courseCode": "CSS 219",
    "title": "Intelligence-led policing",
    "format": "Essay · 250–400 words",
    "question": "Discuss intelligence-led policing in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-15"
  },
  {
    "courseCode": "CSS 219",
    "title": "The relationship between intelligence and investi...",
    "format": "Essay · 250–400 words",
    "question": "Examine the relationship between intelligence and investigation in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-16"
  },
  {
    "courseCode": "CSS 219",
    "title": "Inter-agency intelligence sharing",
    "format": "Essay · 250–400 words",
    "question": "Analyse inter-agency intelligence sharing in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-17"
  },
  {
    "courseCode": "CSS 219",
    "title": "Confidentiality, privacy and legal safeguards",
    "format": "Essay · 250–400 words",
    "question": "Explain confidentiality, privacy and legal safeguards in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-18"
  },
  {
    "courseCode": "CSS 219",
    "title": "Analytical bias and intelligence failure",
    "format": "Essay · 250–400 words",
    "question": "Discuss analytical bias and intelligence failure in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-19"
  },
  {
    "courseCode": "CSS 219",
    "title": "Ethics and accountability in intelligence work",
    "format": "Essay · 250–400 words",
    "question": "Examine ethics and accountability in intelligence work in the context of Intelligence and Investigation Management. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the intelligence concept, explain the relevant stages, methods or actors, and show how it supports security decision-making. Address reliability, legality, confidentiality and ethical safeguards where relevant.",
    "id": "CSS219-20"
  },
  {
    "courseCode": "CSS 221",
    "title": "The meaning and scope of security studies",
    "format": "Essay · 250–400 words",
    "question": "Explain the meaning and scope of security studies in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-02"
  },
  {
    "courseCode": "CSS 221",
    "title": "Traditional and non-traditional approaches to sec...",
    "format": "Essay · 250–400 words",
    "question": "Discuss traditional and non-traditional approaches to security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-03"
  },
  {
    "courseCode": "CSS 221",
    "title": "Realism and the role of power in security",
    "format": "Essay · 250–400 words",
    "question": "Examine realism and the role of power in security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-04"
  },
  {
    "courseCode": "CSS 221",
    "title": "Liberalism and international cooperation",
    "format": "Essay · 250–400 words",
    "question": "Analyse liberalism and international cooperation in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-05"
  },
  {
    "courseCode": "CSS 221",
    "title": "The security dilemma",
    "format": "Essay · 250–400 words",
    "question": "Explain the security dilemma in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-06"
  },
  {
    "courseCode": "CSS 221",
    "title": "Balance of power and deterrence",
    "format": "Essay · 250–400 words",
    "question": "Discuss balance of power and deterrence in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-07"
  },
  {
    "courseCode": "CSS 221",
    "title": "Constructivism and the social construction of thr...",
    "format": "Essay · 250–400 words",
    "question": "Examine constructivism and the social construction of threats in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-08"
  },
  {
    "courseCode": "CSS 221",
    "title": "The Copenhagen School and securitisation",
    "format": "Essay · 250–400 words",
    "question": "Analyse the copenhagen school and securitisation in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-09"
  },
  {
    "courseCode": "CSS 221",
    "title": "Human security and its dimensions",
    "format": "Essay · 250–400 words",
    "question": "Explain human security and its dimensions in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-10"
  },
  {
    "courseCode": "CSS 221",
    "title": "Critical security studies",
    "format": "Essay · 250–400 words",
    "question": "Discuss critical security studies in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-11"
  },
  {
    "courseCode": "CSS 221",
    "title": "Marxist approaches to security",
    "format": "Essay · 250–400 words",
    "question": "Examine marxist approaches to security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-12"
  },
  {
    "courseCode": "CSS 221",
    "title": "Feminist perspectives on security",
    "format": "Essay · 250–400 words",
    "question": "Analyse feminist perspectives on security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-13"
  },
  {
    "courseCode": "CSS 221",
    "title": "Postcolonial perspectives on security",
    "format": "Essay · 250–400 words",
    "question": "Explain postcolonial perspectives on security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-14"
  },
  {
    "courseCode": "CSS 221",
    "title": "National security and state sovereignty",
    "format": "Essay · 250–400 words",
    "question": "Discuss national security and state sovereignty in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-15"
  },
  {
    "courseCode": "CSS 221",
    "title": "Collective security and alliances",
    "format": "Essay · 250–400 words",
    "question": "Examine collective security and alliances in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-16"
  },
  {
    "courseCode": "CSS 221",
    "title": "Regional security complexes",
    "format": "Essay · 250–400 words",
    "question": "Analyse regional security complexes in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-17"
  },
  {
    "courseCode": "CSS 221",
    "title": "Environmental and climate security",
    "format": "Essay · 250–400 words",
    "question": "Explain environmental and climate security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-18"
  },
  {
    "courseCode": "CSS 221",
    "title": "Cybersecurity as an emerging security concern",
    "format": "Essay · 250–400 words",
    "question": "Discuss cybersecurity as an emerging security concern in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-19"
  },
  {
    "courseCode": "CSS 221",
    "title": "Comparing state-centric and people-centred security",
    "format": "Essay · 250–400 words",
    "question": "Examine comparing state-centric and people-centred security in the context of Theoretical Perspectives on Security Studies. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Introduce the perspective and its core assumptions, explain how it interprets security, identify its strengths and limitations, and illustrate its argument with an appropriate international or Nigerian example.",
    "id": "CSS221-20"
  },
  {
    "courseCode": "CSS 223",
    "title": "Meaning and scope of security-sector governance",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and scope of security-sector governance in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-02"
  },
  {
    "courseCode": "CSS 223",
    "title": "Democratic principles in security governance",
    "format": "Essay · 250–400 words",
    "question": "Discuss democratic principles in security governance in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-03"
  },
  {
    "courseCode": "CSS 223",
    "title": "Civilian control of the armed forces",
    "format": "Essay · 250–400 words",
    "question": "Examine civilian control of the armed forces in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-04"
  },
  {
    "courseCode": "CSS 223",
    "title": "Legislative oversight of security institutions",
    "format": "Essay · 250–400 words",
    "question": "Analyse legislative oversight of security institutions in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-05"
  },
  {
    "courseCode": "CSS 223",
    "title": "Judicial oversight and the rule of law",
    "format": "Essay · 250–400 words",
    "question": "Explain judicial oversight and the rule of law in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-06"
  },
  {
    "courseCode": "CSS 223",
    "title": "Executive authority and security policy",
    "format": "Essay · 250–400 words",
    "question": "Discuss executive authority and security policy in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-07"
  },
  {
    "courseCode": "CSS 223",
    "title": "Transparency and public access to information",
    "format": "Essay · 250–400 words",
    "question": "Examine transparency and public access to information in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-08"
  },
  {
    "courseCode": "CSS 223",
    "title": "Accountability mechanisms in the security sector",
    "format": "Essay · 250–400 words",
    "question": "Analyse accountability mechanisms in the security sector in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-09"
  },
  {
    "courseCode": "CSS 223",
    "title": "Human rights standards for security agencies",
    "format": "Essay · 250–400 words",
    "question": "Explain human rights standards for security agencies in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-10"
  },
  {
    "courseCode": "CSS 223",
    "title": "The role of civil society organisations",
    "format": "Essay · 250–400 words",
    "question": "Discuss the role of civil society organisations in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-11"
  },
  {
    "courseCode": "CSS 223",
    "title": "The media and democratic security governance",
    "format": "Essay · 250–400 words",
    "question": "Examine the media and democratic security governance in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-12"
  },
  {
    "courseCode": "CSS 223",
    "title": "Gender responsiveness in security institutions",
    "format": "Essay · 250–400 words",
    "question": "Analyse gender responsiveness in security institutions in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-13"
  },
  {
    "courseCode": "CSS 223",
    "title": "Security-sector reform and institutional development",
    "format": "Essay · 250–400 words",
    "question": "Explain security-sector reform and institutional development in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-14"
  },
  {
    "courseCode": "CSS 223",
    "title": "Corruption and impunity in security institutions",
    "format": "Essay · 250–400 words",
    "question": "Discuss corruption and impunity in security institutions in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-15"
  },
  {
    "courseCode": "CSS 223",
    "title": "Community participation in security governance",
    "format": "Essay · 250–400 words",
    "question": "Examine community participation in security governance in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-16"
  },
  {
    "courseCode": "CSS 223",
    "title": "Parliamentary committees and budget oversight",
    "format": "Essay · 250–400 words",
    "question": "Analyse parliamentary committees and budget oversight in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-17"
  },
  {
    "courseCode": "CSS 223",
    "title": "Managing intelligence agencies in a democracy",
    "format": "Essay · 250–400 words",
    "question": "Explain managing intelligence agencies in a democracy in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-18"
  },
  {
    "courseCode": "CSS 223",
    "title": "Security governance during emergencies",
    "format": "Essay · 250–400 words",
    "question": "Discuss security governance during emergencies in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-19"
  },
  {
    "courseCode": "CSS 223",
    "title": "Challenges to democratic security-sector governance",
    "format": "Essay · 250–400 words",
    "question": "Examine challenges to democratic security-sector governance in the context of Democracy and Governance of Security Sector. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the governance principle, identify the institutions responsible and describe the mechanisms through which oversight or accountability operates. Relate your answer to democracy, constitutionalism and human rights.",
    "id": "CSS223-20"
  },
  {
    "courseCode": "FSS 101",
    "title": "Simplifying fractions and operations on fractions",
    "format": "Worked solution · show every step",
    "question": "Explain simplifying fractions and operations on fractions. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-02"
  },
  {
    "courseCode": "FSS 101",
    "title": "Operations involving positive and negative integers",
    "format": "Worked solution · show every step",
    "question": "Discuss operations involving positive and negative integers. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-03"
  },
  {
    "courseCode": "FSS 101",
    "title": "Laws of indices and standard form",
    "format": "Worked solution · show every step",
    "question": "Examine laws of indices and standard form. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-04"
  },
  {
    "courseCode": "FSS 101",
    "title": "Algebraic expressions and simplification",
    "format": "Worked solution · show every step",
    "question": "Analyse algebraic expressions and simplification. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-05"
  },
  {
    "courseCode": "FSS 101",
    "title": "Solving linear equations",
    "format": "Worked solution · show every step",
    "question": "Explain solving linear equations. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-06"
  },
  {
    "courseCode": "FSS 101",
    "title": "Solving simultaneous linear equations",
    "format": "Worked solution · show every step",
    "question": "Discuss solving simultaneous linear equations. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-07"
  },
  {
    "courseCode": "FSS 101",
    "title": "Changing the subject of a formula",
    "format": "Worked solution · show every step",
    "question": "Examine changing the subject of a formula. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-08"
  },
  {
    "courseCode": "FSS 101",
    "title": "Ratio, proportion and rates",
    "format": "Worked solution · show every step",
    "question": "Analyse ratio, proportion and rates. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-09"
  },
  {
    "courseCode": "FSS 101",
    "title": "Percentages, increase and decrease",
    "format": "Worked solution · show every step",
    "question": "Explain percentages, increase and decrease. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-10"
  },
  {
    "courseCode": "FSS 101",
    "title": "Simple interest and compound interest",
    "format": "Worked solution · show every step",
    "question": "Discuss simple interest and compound interest. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-11"
  },
  {
    "courseCode": "FSS 101",
    "title": "Mean from an ungrouped data set",
    "format": "Worked solution · show every step",
    "question": "Examine mean from an ungrouped data set. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-12"
  },
  {
    "courseCode": "FSS 101",
    "title": "Median and mode from raw data",
    "format": "Worked solution · show every step",
    "question": "Analyse median and mode from raw data. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-13"
  },
  {
    "courseCode": "FSS 101",
    "title": "Range and measures of dispersion",
    "format": "Worked solution · show every step",
    "question": "Explain range and measures of dispersion. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-14"
  },
  {
    "courseCode": "FSS 101",
    "title": "Reading and interpreting frequency tables",
    "format": "Worked solution · show every step",
    "question": "Discuss reading and interpreting frequency tables. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-15"
  },
  {
    "courseCode": "FSS 101",
    "title": "Constructing and interpreting bar charts",
    "format": "Worked solution · show every step",
    "question": "Examine constructing and interpreting bar charts. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-16"
  },
  {
    "courseCode": "FSS 101",
    "title": "Calculating probabilities of simple events",
    "format": "Worked solution · show every step",
    "question": "Analyse calculating probabilities of simple events. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-17"
  },
  {
    "courseCode": "FSS 101",
    "title": "Sets, subsets and set operations",
    "format": "Worked solution · show every step",
    "question": "Explain sets, subsets and set operations. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-18"
  },
  {
    "courseCode": "FSS 101",
    "title": "Factorials and basic counting principles",
    "format": "Worked solution · show every step",
    "question": "Discuss factorials and basic counting principles. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-19"
  },
  {
    "courseCode": "FSS 101",
    "title": "Substitution into formulae and evaluating express...",
    "format": "Worked solution · show every step",
    "question": "Examine substitution into formulae and evaluating expressions. Set out the relevant rule or formula, work through a suitable example step by step, and explain how the result should be interpreted.",
    "guide": "Show every step of your working, state the formula or mathematical rule used, substitute the values carefully and present the final answer clearly. Include units and a short interpretation where appropriate.",
    "id": "FSS101-20"
  },
  {
    "courseCode": "SOC 205",
    "title": "Meaning and dimensions of social inequality",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and dimensions of social inequality in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-02"
  },
  {
    "courseCode": "SOC 205",
    "title": "Social stratification and social hierarchy",
    "format": "Essay · 250–400 words",
    "question": "Discuss social stratification and social hierarchy in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-03"
  },
  {
    "courseCode": "SOC 205",
    "title": "Social class and life chances",
    "format": "Essay · 250–400 words",
    "question": "Examine social class and life chances in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-04"
  },
  {
    "courseCode": "SOC 205",
    "title": "Wealth, income and occupational inequality",
    "format": "Essay · 250–400 words",
    "question": "Analyse wealth, income and occupational inequality in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-05"
  },
  {
    "courseCode": "SOC 205",
    "title": "Status, power and prestige",
    "format": "Essay · 250–400 words",
    "question": "Explain status, power and prestige in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-06"
  },
  {
    "courseCode": "SOC 205",
    "title": "Theories of social stratification",
    "format": "Essay · 250–400 words",
    "question": "Discuss theories of social stratification in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-07"
  },
  {
    "courseCode": "SOC 205",
    "title": "Marxist explanations of class inequality",
    "format": "Essay · 250–400 words",
    "question": "Examine marxist explanations of class inequality in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-08"
  },
  {
    "courseCode": "SOC 205",
    "title": "Weberian views of class, status and power",
    "format": "Essay · 250–400 words",
    "question": "Analyse weberian views of class, status and power in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-09"
  },
  {
    "courseCode": "SOC 205",
    "title": "Functionalist explanations of inequality",
    "format": "Essay · 250–400 words",
    "question": "Explain functionalist explanations of inequality in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-10"
  },
  {
    "courseCode": "SOC 205",
    "title": "Gender inequality and patriarchy",
    "format": "Essay · 250–400 words",
    "question": "Discuss gender inequality and patriarchy in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-11"
  },
  {
    "courseCode": "SOC 205",
    "title": "Ethnic inequality and discrimination",
    "format": "Essay · 250–400 words",
    "question": "Examine ethnic inequality and discrimination in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-12"
  },
  {
    "courseCode": "SOC 205",
    "title": "Educational inequality and unequal opportunity",
    "format": "Essay · 250–400 words",
    "question": "Analyse educational inequality and unequal opportunity in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-13"
  },
  {
    "courseCode": "SOC 205",
    "title": "Health inequality and access to services",
    "format": "Essay · 250–400 words",
    "question": "Explain health inequality and access to services in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-14"
  },
  {
    "courseCode": "SOC 205",
    "title": "Poverty, deprivation and social exclusion",
    "format": "Essay · 250–400 words",
    "question": "Discuss poverty, deprivation and social exclusion in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-15"
  },
  {
    "courseCode": "SOC 205",
    "title": "Rural and urban inequalities",
    "format": "Essay · 250–400 words",
    "question": "Examine rural and urban inequalities in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-16"
  },
  {
    "courseCode": "SOC 205",
    "title": "Intergenerational social mobility",
    "format": "Essay · 250–400 words",
    "question": "Analyse intergenerational social mobility in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-17"
  },
  {
    "courseCode": "SOC 205",
    "title": "Global inequality between societies",
    "format": "Essay · 250–400 words",
    "question": "Explain global inequality between societies in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-18"
  },
  {
    "courseCode": "SOC 205",
    "title": "Social policies for reducing inequality",
    "format": "Essay · 250–400 words",
    "question": "Discuss social policies for reducing inequality in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-19"
  },
  {
    "courseCode": "SOC 205",
    "title": "The relationship between inequality and social ch...",
    "format": "Essay · 250–400 words",
    "question": "Examine the relationship between inequality and social change in the context of Introduction to Social Inequality. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the sociological concept, explain its dimensions or theoretical interpretations, and analyse how it shapes opportunities, resources and life chances. Use relevant examples and discuss possible social responses.",
    "id": "SOC205-20"
  },
  {
    "courseCode": "SOC 211",
    "title": "Meaning and sociological study of the military",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and sociological study of the military in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-02"
  },
  {
    "courseCode": "SOC 211",
    "title": "The state and the legitimate use of force",
    "format": "Essay · 250–400 words",
    "question": "Discuss the state and the legitimate use of force in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-03"
  },
  {
    "courseCode": "SOC 211",
    "title": "The military as an institution in society",
    "format": "Essay · 250–400 words",
    "question": "Examine the military as an institution in society in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-04"
  },
  {
    "courseCode": "SOC 211",
    "title": "Civil-military relations",
    "format": "Essay · 250–400 words",
    "question": "Analyse civil-military relations in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-05"
  },
  {
    "courseCode": "SOC 211",
    "title": "Civilian supremacy and democratic control",
    "format": "Essay · 250–400 words",
    "question": "Explain civilian supremacy and democratic control in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-06"
  },
  {
    "courseCode": "SOC 211",
    "title": "Military professionalism and political neutrality",
    "format": "Essay · 250–400 words",
    "question": "Discuss military professionalism and political neutrality in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-07"
  },
  {
    "courseCode": "SOC 211",
    "title": "Military intervention in politics",
    "format": "Essay · 250–400 words",
    "question": "Examine military intervention in politics in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-08"
  },
  {
    "courseCode": "SOC 211",
    "title": "Theories explaining military coups",
    "format": "Essay · 250–400 words",
    "question": "Analyse theories explaining military coups in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-09"
  },
  {
    "courseCode": "SOC 211",
    "title": "The military and nation-building",
    "format": "Essay · 250–400 words",
    "question": "Explain the military and nation-building in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-10"
  },
  {
    "courseCode": "SOC 211",
    "title": "The military and national development",
    "format": "Essay · 250–400 words",
    "question": "Discuss the military and national development in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-11"
  },
  {
    "courseCode": "SOC 211",
    "title": "Military expenditure and public resources",
    "format": "Essay · 250–400 words",
    "question": "Examine military expenditure and public resources in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-12"
  },
  {
    "courseCode": "SOC 211",
    "title": "The armed forces and internal security",
    "format": "Essay · 250–400 words",
    "question": "Analyse the armed forces and internal security in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-13"
  },
  {
    "courseCode": "SOC 211",
    "title": "Human rights and military operations",
    "format": "Essay · 250–400 words",
    "question": "Explain human rights and military operations in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-14"
  },
  {
    "courseCode": "SOC 211",
    "title": "Legislative oversight of the military",
    "format": "Essay · 250–400 words",
    "question": "Discuss legislative oversight of the military in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-15"
  },
  {
    "courseCode": "SOC 211",
    "title": "The military, democracy and constitutionalism",
    "format": "Essay · 250–400 words",
    "question": "Examine the military, democracy and constitutionalism in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-16"
  },
  {
    "courseCode": "SOC 211",
    "title": "Military recruitment and social representation",
    "format": "Essay · 250–400 words",
    "question": "Analyse military recruitment and social representation in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-17"
  },
  {
    "courseCode": "SOC 211",
    "title": "The military and foreign policy",
    "format": "Essay · 250–400 words",
    "question": "Explain the military and foreign policy in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-18"
  },
  {
    "courseCode": "SOC 211",
    "title": "Post-conflict security-sector reform",
    "format": "Essay · 250–400 words",
    "question": "Discuss post-conflict security-sector reform in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-19"
  },
  {
    "courseCode": "SOC 211",
    "title": "Challenges in contemporary civil-military relations",
    "format": "Essay · 250–400 words",
    "question": "Examine challenges in contemporary civil-military relations in the context of The Military and the State. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relationship between the military and the state, identify the relevant political or sociological principles, and analyse implications for democracy, development and civil-military relations.",
    "id": "SOC211-20"
  },
  {
    "courseCode": "SOC 207",
    "title": "Meaning, scope and sources of population data",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning, scope and sources of population data in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-02"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population size, distribution and density",
    "format": "Essay · 250–400 words",
    "question": "Discuss population size, distribution and density in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-03"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population composition and age-sex structure",
    "format": "Essay · 250–400 words",
    "question": "Examine population composition and age-sex structure in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-04"
  },
  {
    "courseCode": "SOC 207",
    "title": "Fertility and its measurement",
    "format": "Essay · 250–400 words",
    "question": "Analyse fertility and its measurement in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-05"
  },
  {
    "courseCode": "SOC 207",
    "title": "Mortality and its measurement",
    "format": "Essay · 250–400 words",
    "question": "Explain mortality and its measurement in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-06"
  },
  {
    "courseCode": "SOC 207",
    "title": "Migration and its measurement",
    "format": "Essay · 250–400 words",
    "question": "Discuss migration and its measurement in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-07"
  },
  {
    "courseCode": "SOC 207",
    "title": "Natural increase and population growth",
    "format": "Essay · 250–400 words",
    "question": "Examine natural increase and population growth in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-08"
  },
  {
    "courseCode": "SOC 207",
    "title": "The demographic transition model",
    "format": "Essay · 250–400 words",
    "question": "Analyse the demographic transition model in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-09"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population pyramids and their interpretation",
    "format": "Essay · 250–400 words",
    "question": "Explain population pyramids and their interpretation in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-10"
  },
  {
    "courseCode": "SOC 207",
    "title": "Life tables and life expectancy",
    "format": "Essay · 250–400 words",
    "question": "Discuss life tables and life expectancy in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-11"
  },
  {
    "courseCode": "SOC 207",
    "title": "Dependency ratios and their significance",
    "format": "Essay · 250–400 words",
    "question": "Examine dependency ratios and their significance in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-12"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population census: purposes and limitations",
    "format": "Essay · 250–400 words",
    "question": "Analyse population census: purposes and limitations in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-13"
  },
  {
    "courseCode": "SOC 207",
    "title": "Sampling and population surveys",
    "format": "Essay · 250–400 words",
    "question": "Explain sampling and population surveys in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-14"
  },
  {
    "courseCode": "SOC 207",
    "title": "Urbanisation and rural population change",
    "format": "Essay · 250–400 words",
    "question": "Discuss urbanisation and rural population change in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-15"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population theories and demographic explanations",
    "format": "Essay · 250–400 words",
    "question": "Examine population theories and demographic explanations in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-16"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population growth and economic development",
    "format": "Essay · 250–400 words",
    "question": "Analyse population growth and economic development in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-17"
  },
  {
    "courseCode": "SOC 207",
    "title": "Population policy and planning",
    "format": "Essay · 250–400 words",
    "question": "Explain population policy and planning in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-18"
  },
  {
    "courseCode": "SOC 207",
    "title": "Demographic dividend and population ageing",
    "format": "Essay · 250–400 words",
    "question": "Discuss demographic dividend and population ageing in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-19"
  },
  {
    "courseCode": "SOC 207",
    "title": "Data quality and challenges in population analysis",
    "format": "Essay · 250–400 words",
    "question": "Examine data quality and challenges in population analysis in the context of Introduction to Population Analysis. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the demographic concept, explain how it is measured or interpreted, and discuss its effects on population structure and change. Use examples and show calculations where the question requires them.",
    "id": "SOC207-20"
  },
  {
    "courseCode": "PCS 207",
    "title": "Meaning and nature of conflict",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and nature of conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-02"
  },
  {
    "courseCode": "PCS 207",
    "title": "Types and levels of conflict",
    "format": "Essay · 250–400 words",
    "question": "Discuss types and levels of conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-03"
  },
  {
    "courseCode": "PCS 207",
    "title": "Causes of intrastate conflict",
    "format": "Essay · 250–400 words",
    "question": "Examine causes of intrastate conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-04"
  },
  {
    "courseCode": "PCS 207",
    "title": "Causes of interstate conflict",
    "format": "Essay · 250–400 words",
    "question": "Analyse causes of interstate conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-05"
  },
  {
    "courseCode": "PCS 207",
    "title": "Political and economic causes of war",
    "format": "Essay · 250–400 words",
    "question": "Explain political and economic causes of war in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-06"
  },
  {
    "courseCode": "PCS 207",
    "title": "Identity, ethnicity and religious conflict",
    "format": "Essay · 250–400 words",
    "question": "Discuss identity, ethnicity and religious conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-07"
  },
  {
    "courseCode": "PCS 207",
    "title": "Theories of conflict and war",
    "format": "Essay · 250–400 words",
    "question": "Examine theories of conflict and war in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-08"
  },
  {
    "courseCode": "PCS 207",
    "title": "Nationalism and self-determination conflicts",
    "format": "Essay · 250–400 words",
    "question": "Analyse nationalism and self-determination conflicts in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-09"
  },
  {
    "courseCode": "PCS 207",
    "title": "Resource competition and conflict",
    "format": "Essay · 250–400 words",
    "question": "Explain resource competition and conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-10"
  },
  {
    "courseCode": "PCS 207",
    "title": "Armed non-state actors and insurgency",
    "format": "Essay · 250–400 words",
    "question": "Discuss armed non-state actors and insurgency in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-11"
  },
  {
    "courseCode": "PCS 207",
    "title": "Terrorism and asymmetric conflict",
    "format": "Essay · 250–400 words",
    "question": "Examine terrorism and asymmetric conflict in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-12"
  },
  {
    "courseCode": "PCS 207",
    "title": "The impact of war on civilians",
    "format": "Essay · 250–400 words",
    "question": "Analyse the impact of war on civilians in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-13"
  },
  {
    "courseCode": "PCS 207",
    "title": "International humanitarian law and civilian prote...",
    "format": "Essay · 250–400 words",
    "question": "Explain international humanitarian law and civilian protection in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-14"
  },
  {
    "courseCode": "PCS 207",
    "title": "Conflict prevention and early warning",
    "format": "Essay · 250–400 words",
    "question": "Discuss conflict prevention and early warning in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-15"
  },
  {
    "courseCode": "PCS 207",
    "title": "Negotiation and diplomatic conflict resolution",
    "format": "Essay · 250–400 words",
    "question": "Examine negotiation and diplomatic conflict resolution in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-16"
  },
  {
    "courseCode": "PCS 207",
    "title": "Mediation and third-party intervention",
    "format": "Essay · 250–400 words",
    "question": "Analyse mediation and third-party intervention in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-17"
  },
  {
    "courseCode": "PCS 207",
    "title": "Peacekeeping and peace enforcement",
    "format": "Essay · 250–400 words",
    "question": "Explain peacekeeping and peace enforcement in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-18"
  },
  {
    "courseCode": "PCS 207",
    "title": "Post-conflict reconstruction and peacebuilding",
    "format": "Essay · 250–400 words",
    "question": "Discuss post-conflict reconstruction and peacebuilding in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-19"
  },
  {
    "courseCode": "PCS 207",
    "title": "The role of the United Nations and regional organ...",
    "format": "Essay · 250–400 words",
    "question": "Examine the role of the united nations and regional organisations in the context of Understanding Conflict and War in a Global Context. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the conflict concept, explain the causes or processes involved, analyse the consequences for affected groups and evaluate relevant prevention, resolution or peacebuilding approaches.",
    "id": "PCS207-20"
  },
  {
    "courseCode": "CSS 215",
    "title": "Meaning and scope of traffic criminology",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and scope of traffic criminology in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-02"
  },
  {
    "courseCode": "CSS 215",
    "title": "The relationship between traffic offences and cri...",
    "format": "Essay · 250–400 words",
    "question": "Discuss the relationship between traffic offences and criminology in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-03"
  },
  {
    "courseCode": "CSS 215",
    "title": "Development of road traffic regulation in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Examine development of road traffic regulation in nigeria in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-04"
  },
  {
    "courseCode": "CSS 215",
    "title": "The role of road traffic laws and regulations",
    "format": "Essay · 250–400 words",
    "question": "Analyse the role of road traffic laws and regulations in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-05"
  },
  {
    "courseCode": "CSS 215",
    "title": "Responsibilities of road users",
    "format": "Essay · 250–400 words",
    "question": "Explain responsibilities of road users in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-06"
  },
  {
    "courseCode": "CSS 215",
    "title": "Driver licensing and qualification requirements",
    "format": "Essay · 250–400 words",
    "question": "Discuss driver licensing and qualification requirements in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-07"
  },
  {
    "courseCode": "CSS 215",
    "title": "Vehicle registration and roadworthiness",
    "format": "Essay · 250–400 words",
    "question": "Examine vehicle registration and roadworthiness in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-08"
  },
  {
    "courseCode": "CSS 215",
    "title": "Speeding and dangerous driving",
    "format": "Essay · 250–400 words",
    "question": "Analyse speeding and dangerous driving in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-09"
  },
  {
    "courseCode": "CSS 215",
    "title": "Driving under the influence and impairment",
    "format": "Essay · 250–400 words",
    "question": "Explain driving under the influence and impairment in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-10"
  },
  {
    "courseCode": "CSS 215",
    "title": "Use of seat belts and protective equipment",
    "format": "Essay · 250–400 words",
    "question": "Discuss use of seat belts and protective equipment in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-11"
  },
  {
    "courseCode": "CSS 215",
    "title": "Traffic signs, signals and road markings",
    "format": "Essay · 250–400 words",
    "question": "Examine traffic signs, signals and road markings in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-12"
  },
  {
    "courseCode": "CSS 215",
    "title": "Pedestrian safety and vulnerable road users",
    "format": "Essay · 250–400 words",
    "question": "Analyse pedestrian safety and vulnerable road users in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-13"
  },
  {
    "courseCode": "CSS 215",
    "title": "Commercial transport and passenger safety",
    "format": "Essay · 250–400 words",
    "question": "Explain commercial transport and passenger safety in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-14"
  },
  {
    "courseCode": "CSS 215",
    "title": "Road traffic enforcement institutions in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Discuss road traffic enforcement institutions in nigeria in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-15"
  },
  {
    "courseCode": "CSS 215",
    "title": "Traffic offences, penalties and due process",
    "format": "Essay · 250–400 words",
    "question": "Examine traffic offences, penalties and due process in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-16"
  },
  {
    "courseCode": "CSS 215",
    "title": "Causes and patterns of road traffic crashes",
    "format": "Essay · 250–400 words",
    "question": "Analyse causes and patterns of road traffic crashes in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-17"
  },
  {
    "courseCode": "CSS 215",
    "title": "Road safety education and public awareness",
    "format": "Essay · 250–400 words",
    "question": "Explain road safety education and public awareness in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-18"
  },
  {
    "courseCode": "CSS 215",
    "title": "Traffic management and accident prevention",
    "format": "Essay · 250–400 words",
    "question": "Discuss traffic management and accident prevention in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-19"
  },
  {
    "courseCode": "CSS 215",
    "title": "Challenges of traffic law administration in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Examine challenges of traffic law administration in nigeria in the context of Traffic Criminology, Legislation and Administration in Nigeria. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Explain the relevant traffic or road-safety concept, identify the applicable responsibilities and institutions, and analyse how legislation, enforcement, education and infrastructure can reduce risk in Nigeria.",
    "id": "CSS215-20"
  },
  {
    "courseCode": "CSS 217",
    "title": "Meaning and sociological study of punishment",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and sociological study of punishment in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-02"
  },
  {
    "courseCode": "CSS 217",
    "title": "Historical development of punishment",
    "format": "Essay · 250–400 words",
    "question": "Discuss historical development of punishment in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-03"
  },
  {
    "courseCode": "CSS 217",
    "title": "Retribution as a theory of punishment",
    "format": "Essay · 250–400 words",
    "question": "Examine retribution as a theory of punishment in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-04"
  },
  {
    "courseCode": "CSS 217",
    "title": "Deterrence: general and specific",
    "format": "Essay · 250–400 words",
    "question": "Analyse deterrence: general and specific in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-05"
  },
  {
    "courseCode": "CSS 217",
    "title": "Incapacitation and public protection",
    "format": "Essay · 250–400 words",
    "question": "Explain incapacitation and public protection in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-06"
  },
  {
    "courseCode": "CSS 217",
    "title": "Rehabilitation and offender reform",
    "format": "Essay · 250–400 words",
    "question": "Discuss rehabilitation and offender reform in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-07"
  },
  {
    "courseCode": "CSS 217",
    "title": "Restorative justice and reparation",
    "format": "Essay · 250–400 words",
    "question": "Examine restorative justice and reparation in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-08"
  },
  {
    "courseCode": "CSS 217",
    "title": "Theories explaining the purpose of punishment",
    "format": "Essay · 250–400 words",
    "question": "Analyse theories explaining the purpose of punishment in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-09"
  },
  {
    "courseCode": "CSS 217",
    "title": "Imprisonment and its social consequences",
    "format": "Essay · 250–400 words",
    "question": "Explain imprisonment and its social consequences in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-10"
  },
  {
    "courseCode": "CSS 217",
    "title": "Non-custodial sentences and alternatives to prison",
    "format": "Essay · 250–400 words",
    "question": "Discuss non-custodial sentences and alternatives to prison in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-11"
  },
  {
    "courseCode": "CSS 217",
    "title": "Probation and parole",
    "format": "Essay · 250–400 words",
    "question": "Examine probation and parole in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-12"
  },
  {
    "courseCode": "CSS 217",
    "title": "Correctional institutions and administration",
    "format": "Essay · 250–400 words",
    "question": "Analyse correctional institutions and administration in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-13"
  },
  {
    "courseCode": "CSS 217",
    "title": "Awaiting-trial detention and its implications",
    "format": "Essay · 250–400 words",
    "question": "Explain awaiting-trial detention and its implications in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-14"
  },
  {
    "courseCode": "CSS 217",
    "title": "Prison overcrowding and correctional challenges",
    "format": "Essay · 250–400 words",
    "question": "Discuss prison overcrowding and correctional challenges in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-15"
  },
  {
    "courseCode": "CSS 217",
    "title": "Classification and treatment of offenders",
    "format": "Essay · 250–400 words",
    "question": "Examine classification and treatment of offenders in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-16"
  },
  {
    "courseCode": "CSS 217",
    "title": "Rehabilitation through education and vocational t...",
    "format": "Essay · 250–400 words",
    "question": "Analyse rehabilitation through education and vocational training in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-17"
  },
  {
    "courseCode": "CSS 217",
    "title": "Reintegration and aftercare for released offenders",
    "format": "Essay · 250–400 words",
    "question": "Explain reintegration and aftercare for released offenders in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-18"
  },
  {
    "courseCode": "CSS 217",
    "title": "Recidivism and factors associated with reoffending",
    "format": "Essay · 250–400 words",
    "question": "Discuss recidivism and factors associated with reoffending in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-19"
  },
  {
    "courseCode": "CSS 217",
    "title": "Human rights and standards in correctional settings",
    "format": "Essay · 250–400 words",
    "question": "Examine human rights and standards in correctional settings in the context of Sociology of Punishment and Corrections. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the punishment or correctional concept, explain its objectives and theoretical basis, and assess its effects on offenders, victims and society. Include relevant correctional examples and limitations.",
    "id": "CSS217-20"
  },
  {
    "courseCode": "CSS 213",
    "title": "Meaning and components of national security",
    "format": "Essay · 250–400 words",
    "question": "Explain meaning and components of national security in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-02"
  },
  {
    "courseCode": "CSS 213",
    "title": "National interests and security objectives",
    "format": "Essay · 250–400 words",
    "question": "Discuss national interests and security objectives in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-03"
  },
  {
    "courseCode": "CSS 213",
    "title": "National security policy: meaning and purpose",
    "format": "Essay · 250–400 words",
    "question": "Examine national security policy: meaning and purpose in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-04"
  },
  {
    "courseCode": "CSS 213",
    "title": "National security strategy: meaning and purpose",
    "format": "Essay · 250–400 words",
    "question": "Analyse national security strategy: meaning and purpose in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-05"
  },
  {
    "courseCode": "CSS 213",
    "title": "The process of formulating security policy",
    "format": "Essay · 250–400 words",
    "question": "Explain the process of formulating security policy in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-06"
  },
  {
    "courseCode": "CSS 213",
    "title": "Threat assessment and strategic environment analysis",
    "format": "Essay · 250–400 words",
    "question": "Discuss threat assessment and strategic environment analysis in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-07"
  },
  {
    "courseCode": "CSS 213",
    "title": "Internal and external security threats",
    "format": "Essay · 250–400 words",
    "question": "Examine internal and external security threats in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-08"
  },
  {
    "courseCode": "CSS 213",
    "title": "Military and defence instruments of national power",
    "format": "Essay · 250–400 words",
    "question": "Analyse military and defence instruments of national power in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-09"
  },
  {
    "courseCode": "CSS 213",
    "title": "Diplomatic instruments and foreign policy",
    "format": "Essay · 250–400 words",
    "question": "Explain diplomatic instruments and foreign policy in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-10"
  },
  {
    "courseCode": "CSS 213",
    "title": "Economic instruments and national resilience",
    "format": "Essay · 250–400 words",
    "question": "Discuss economic instruments and national resilience in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-11"
  },
  {
    "courseCode": "CSS 213",
    "title": "Intelligence support to national security policy",
    "format": "Essay · 250–400 words",
    "question": "Examine intelligence support to national security policy in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-12"
  },
  {
    "courseCode": "CSS 213",
    "title": "Coordination among security institutions",
    "format": "Essay · 250–400 words",
    "question": "Analyse coordination among security institutions in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-13"
  },
  {
    "courseCode": "CSS 213",
    "title": "Comparative approaches to national security",
    "format": "Essay · 250–400 words",
    "question": "Explain comparative approaches to national security in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-14"
  },
  {
    "courseCode": "CSS 213",
    "title": "Regional cooperation and collective security",
    "format": "Essay · 250–400 words",
    "question": "Discuss regional cooperation and collective security in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-15"
  },
  {
    "courseCode": "CSS 213",
    "title": "Counterterrorism policy and strategy",
    "format": "Essay · 250–400 words",
    "question": "Examine counterterrorism policy and strategy in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-16"
  },
  {
    "courseCode": "CSS 213",
    "title": "Human security in national policy",
    "format": "Essay · 250–400 words",
    "question": "Analyse human security in national policy in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-17"
  },
  {
    "courseCode": "CSS 213",
    "title": "Cybersecurity and emerging national threats",
    "format": "Essay · 250–400 words",
    "question": "Explain cybersecurity and emerging national threats in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-18"
  },
  {
    "courseCode": "CSS 213",
    "title": "Implementation and evaluation of security strategies",
    "format": "Essay · 250–400 words",
    "question": "Discuss implementation and evaluation of security strategies in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-19"
  },
  {
    "courseCode": "CSS 213",
    "title": "Democratic oversight and accountability in nation...",
    "format": "Essay · 250–400 words",
    "question": "Examine democratic oversight and accountability in national security in the context of Comparative National Security Policy and Strategy. In your answer, define the key terms, explain the main principles or processes, analyse their significance, and support your discussion with relevant examples.",
    "guide": "Define the policy or strategy concept, explain its objectives and instruments, and analyse how states assess threats, coordinate institutions and evaluate outcomes. Use comparative examples where appropriate.",
    "id": "CSS213-20"
  }
];

const wp$=id=>document.getElementById(id);
let wpCurrent=null,wpInterval=null,wpSeconds=1800;
function wpKey(){return wpCurrent?"fuoye200_written_"+encodeURIComponent(wpCurrent.courseCode)+"_"+encodeURIComponent(wpCurrent.id):""}
function wpWordCount(){const v=wp$("writtenAnswer").value.trim();return v?v.split(/\s+/).length:0}
function wpUpdateCount(){wp$("writtenWordCount").textContent=wpWordCount()}
function wpSave(show=true){if(!wpCurrent)return;localStorage.setItem(wpKey(),wp$("writtenAnswer").value);if(show)wp$("writtenSaveStatus").textContent="Draft saved on this device · "+new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
function wpResetTimer(){if(wpInterval)clearInterval(wpInterval);wpInterval=null;wpSeconds=1800;wp$("writtenTimerDisplay").textContent="30:00";wp$("writtenTimerDisplay").classList.add("hidden");wp$("writtenTimer").textContent="Start 30-minute timer"}
function wpSelectPrompt(){
 const code=wp$("writtenCourse").value,group=writtenPrompts.filter(x=>x.courseCode===code),sel=wp$("writtenPrompt");
 sel.innerHTML="";
 if(!group.length){wpCurrent=null;sel.disabled=true;wp$("writtenAnswer").disabled=true;return}
 group.forEach(p=>{const o=document.createElement("option");o.value=p.id;o.textContent=p.id+" · "+p.title;sel.appendChild(o)});
 sel.disabled=false;sel.value=group[0].id;wpLoadPrompt();
}
function wpLoadPrompt(){
 const id=wp$("writtenPrompt").value;wpCurrent=writtenPrompts.find(x=>x.id===id);
 if(!wpCurrent)return;
 wp$("writtenPromptCard").innerHTML='<p class="eyebrow">YOUR EXAM QUESTION · '+wpCurrent.format+'</p><h3>'+wpCurrent.question+'</h3>';
 wp$("writtenGuidance").innerHTML='<b>How to approach it</b><br>'+wpCurrent.guide;
 wp$("writtenAnswer").disabled=false;wp$("writtenAnswer").value=localStorage.getItem(wpKey())||"";
 ["writtenSave","writtenClear","writtenTimer","writtenPrint"].forEach(id=>wp$(id).disabled=false);
 wp$("writtenSaveStatus").textContent=localStorage.getItem(wpKey())!==null?"Saved draft loaded from this device.":"New draft · not yet written.";
 wpUpdateCount();wpResetTimer();
}
function wpStartTimer(){if(wpInterval){wpResetTimer();return}wp$("writtenTimerDisplay").classList.remove("hidden");wp$("writtenTimer").textContent="Reset timer";wpInterval=setInterval(()=>{wpSeconds--;const m=String(Math.floor(wpSeconds/60)).padStart(2,"0"),s=String(wpSeconds%60).padStart(2,"0");wp$("writtenTimerDisplay").textContent=m+":"+s;if(wpSeconds<=0){clearInterval(wpInterval);wpInterval=null;wp$("writtenTimer").textContent="Start again";wp$("writtenSaveStatus").textContent="Time is up. Review your answer.";wpSave(false)}},1000)}
function initWrittenPractice(){
 const c=wp$("writtenCourse");if(!c)return;
 const seen=new Set();
 writtenPrompts.forEach(p=>{if(seen.has(p.courseCode))return;seen.add(p.courseCode);const o=document.createElement("option");o.value=p.courseCode;o.textContent=p.courseCode+" — "+({"CSS 201":"Nigerian Criminal Procedure and Evidence Act I","CSS 203":"Case Studies in Police Service I","CSS 205":"Police-Community Relations","CSS 207":"The Sociology of Crime and Delinquency","CSS 209":"Corruption and Financial Crimes","CSS 211/CSS 213":"Principles of Security Practice and Management","CSS 219":"Intelligence and Investigation Management","CSS 221":"Theoretical Perspectives on Security Studies","CSS 223":"Democracy and Governance of Security Sector","FSS 101":"Mathematics for the Social Sciences","SOC 205":"Introduction to Social Inequality","SOC 211":"The Military and the State","SOC 207":"Introduction to Population Analysis","PCS 207":"Understanding Conflict and War in a Global Context","CSS 215":"Traffic Criminology, Legislation and Administration in Nigeria","CSS 217":"Sociology of Punishment and Corrections","CSS 213":"Comparative National Security Policy and Strategy"})[p.courseCode];c.appendChild(o)});
 c.addEventListener("change",wpSelectPrompt);wp$("writtenPrompt").addEventListener("change",wpLoadPrompt);
 wp$("writtenAnswer").addEventListener("input",()=>{wpUpdateCount();wpSave(false);wp$("writtenSaveStatus").textContent="Draft autosaved on this device."});
 wp$("writtenSave").addEventListener("click",()=>wpSave(true));
 wp$("writtenClear").addEventListener("click",()=>{if(confirm("Clear this saved answer?")){wp$("writtenAnswer").value="";localStorage.removeItem(wpKey());wpUpdateCount();wp$("writtenSaveStatus").textContent="Draft cleared."}});
 wp$("writtenTimer").addEventListener("click",wpStartTimer);wp$("writtenPrint").addEventListener("click",()=>{wpSave(false);window.print()});
 const jump=wp$("startWritten");if(jump)jump.addEventListener("click",()=>wp$("writtenPractice").scrollIntoView({behavior:"smooth"}));
}
initWrittenPractice();
