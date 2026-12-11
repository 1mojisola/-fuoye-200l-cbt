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
    "courseCode": "CSS 207",
    "title": "Sociological explanations of crime",
    "format": "Essay · 250–400 words",
    "question": "Explain how social environment and social institutions can influence crime and delinquency. Use at least two sociological perspectives or concepts in your discussion.",
    "guide": "Define crime and delinquency in context. Explain relevant concepts from your lectures, show how family, peers, education, neighbourhood or inequality may matter, and provide examples.",
    "id": "CSS207-01"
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
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-01",
    "title": "History of Security Practice",
    "format": "Essay · 250–400 words",
    "question": "Trace the history and development of security practice. Explain the major changes in the nature and organisation of security practice over time.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-02",
    "title": "History of Management Practices in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Discuss the history of management practices in Nigeria. Identify important stages or influences in their development and explain their significance.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-03",
    "title": "Conceptual Clarification: Security and Practice",
    "format": "Essay · 250–400 words",
    "question": "Define the concepts of security and practice. Explain their meanings and show how they are related in the study of security practice.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-04",
    "title": "Conceptual Clarification: Management and Security Management",
    "format": "Essay · 250–400 words",
    "question": "Explain the concepts of management and security management. Distinguish between them and discuss their relationship.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-05",
    "title": "Conceptual Clarification: Security Practice and Security Practices and Management",
    "format": "Essay · 250–400 words",
    "question": "Define security practice and security practices and management. Explain the scope of each concept and how they relate to one another.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-06",
    "title": "Principles of Management",
    "format": "Essay · 250–400 words",
    "question": "Discuss the major principles of management and explain how they contribute to the effective coordination of people and resources in an organisation.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-07",
    "title": "Principles of Security Management",
    "format": "Essay · 250–400 words",
    "question": "Explain the principles of security management and discuss how they guide the planning, organisation, direction and control of security activities.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-08",
    "title": "Types of Security Management",
    "format": "Essay · 250–400 words",
    "question": "Identify and explain the types of security management. Discuss the purpose and application of each type in an organisation.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-09",
    "title": "Functions of Security Practices in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Examine the functions of security practices in Nigeria. Explain how these functions contribute to the protection of lives, property and public order.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-10",
    "title": "Factors of Production",
    "format": "Essay · 250–400 words",
    "question": "Identify and explain the factors of production. Discuss how each factor contributes to the delivery and management of security services.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-11",
    "title": "Leadership Styles in Management",
    "format": "Essay · 250–400 words",
    "question": "Discuss the major leadership styles in management. Explain the advantages and limitations of each style in a security organisation.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-12",
    "title": "Insurance and Risk Management in Security Practices",
    "format": "Essay · 250–400 words",
    "question": "Explain the relationship between insurance and risk management in security practices. Discuss how risk identification, assessment, treatment and insurance can help manage potential losses.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-13",
    "title": "Challenges of Security Practices and Management in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Examine the major challenges facing security practices and management in Nigeria. Explain how these challenges affect the effectiveness of security organisations.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-14",
    "title": "Measures to Curb the Challenges of Security Practices and Management in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Discuss practical measures for addressing the challenges of security practices and management in Nigeria. Explain the roles of government, security organisations, managers and the public.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-15",
    "title": "History and Development of Security Practice in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Discuss the development of security practice in Nigeria and explain how the country's social, political and institutional context has influenced it.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-16",
    "title": "Management Principles Applied to Security Organisations",
    "format": "Essay · 250–400 words",
    "question": "Explain how the principles of management can be applied to the administration of a security organisation. Use relevant examples to support your answer.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-17",
    "title": "Applying the Principles of Security Management",
    "format": "Essay · 250–400 words",
    "question": "Using a practical security situation, show how the principles of security management can be applied to identify needs, organise resources, direct personnel and evaluate results.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-18",
    "title": "Leadership and Decision-Making in Security Management",
    "format": "Essay · 250–400 words",
    "question": "Examine the relationship between leadership styles and decision-making in security management. Explain how a manager's leadership approach can affect staff performance and security outcomes.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-19",
    "title": "Risk Management and Insurance in a Security Organisation",
    "format": "Essay · 250–400 words",
    "question": "Describe the stages involved in managing risk in a security organisation. Explain the role of insurance and discuss why insurance alone cannot replace preventive risk controls.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 211/CSS 213",
    "id": "CSS211-20",
    "title": "Improving Security Practices and Management in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Develop an organised plan for improving security practices and management in Nigeria, drawing on the challenges and corrective measures identified in the course.",
    "guide": "Base your answer on the CSS 211 course outline supplied by your lecturer. Define key terms, explain the relevant principles or processes, and use Nigerian security-management examples where appropriate. Do not assume a specific statutory provision or lecturer-specific classification unless it appears in your notes."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-01",
    "title": "Meaning and purpose of police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Define police-community relations and explain why a positive relationship between police agencies and their host communities is essential to peace and public safety.",
    "guide": "Use the note's emphasis on mutual understanding, public security, equal protection and cooperation. Distinguish the relationship itself from community policing as a strategy."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-02",
    "title": "Community policing",
    "format": "Essay · 250–400 words",
    "question": "Explain community policing as a philosophy and strategy. Discuss its emphasis on partnership, problem-solving and proactive engagement.",
    "guide": "Cover the note's idea of policing the people by the people and for the people, collective responsibility, neighbourhood surveillance and accountability."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-03",
    "title": "Features of community policing",
    "format": "Essay · 250–400 words",
    "question": "Discuss the key features of community policing identified in the lecture note.",
    "guide": "Address partnership building, problem-solving orientation, decentralised decision-making, community engagement and outreach, problem-oriented policing, and preventive measures."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-04",
    "title": "Importance of the police to the community",
    "format": "Essay · 250–400 words",
    "question": "Examine the importance of the police to the community in maintaining public safety and equal justice.",
    "guide": "Use the note's points on peace, protection under the law and impartial protection regardless of wealth, race or culture."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-05",
    "title": "Importance of police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Explain why positive police-community relations are important for effective policing and public safety.",
    "guide": "Include trust, cooperation, professional growth and the note's stated importance of positive relationships."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-06",
    "title": "Challenges in police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Discuss the challenges in police-community relations identified in the lecture note.",
    "guide": "Include low societal trust, centralised control-dominated police systems and failure to be recognised as legitimate. Distinguish these from any additional examples in other material."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-07",
    "title": "Types of police-community relations programmes",
    "format": "Essay · 250–400 words",
    "question": "Identify and explain the three types of police-community relations programmes in the lecture note.",
    "guide": "Explain public information programmes, public relations programmes and civic action programmes, using the lecturer's descriptions."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-08",
    "title": "Personal and mass media",
    "format": "Essay · 250–400 words",
    "question": "Differentiate personal media from mass media as forms of public information used in police-community relations.",
    "guide": "Use the note's examples: face-to-face meetings, rallies, speeches and house-to-house visits; printed materials, billboards and audio-visual communication."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-09",
    "title": "Public Relations Officer",
    "format": "Essay · 250–400 words",
    "question": "Discuss the duties of a Police Public Relations Officer as stated in the lecture note.",
    "guide": "Cover issuing press releases on matters of public concern, building a good image through commendable performance, and evaluating public opinion about police policies, methods and personnel."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-10",
    "title": "Civic Action Officer",
    "format": "Essay · 250–400 words",
    "question": "Explain the duties of a Civic Action Officer in strengthening police-community relations.",
    "guide": "Use the lecturer's listed duties concerning youth athletic activities, fundraising for juvenile delinquents undergoing rehabilitation, and safeguarding the community during calamities."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-11",
    "title": "Measures to enhance police public image",
    "format": "Essay · 250–400 words",
    "question": "Discuss the measures identified in the lecture note for enhancing the public image of the police.",
    "guide": "Address increased police visibility, efficient service delivery, regular dialogue with local officials, community service-oriented policing and media coordination."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-12",
    "title": "Transparency in police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Explain the importance of transparency in strengthening relations between police officers and the public.",
    "guide": "Use the note's explanation of openness, availability and friendly informal interaction as ways to build trust and public confidence."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-13",
    "title": "Accountability in police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Discuss accountability as a principle for strengthening relations between the police and the community.",
    "guide": "Explain that police conduct should meet community expectations and that officers must be held to standards they enforce."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-14",
    "title": "Police values and community goals",
    "format": "Essay · 250–400 words",
    "question": "Explain why the values and goals of the police and the public should be aligned.",
    "guide": "Discuss shared goals, cooperation and how common purpose supports public security."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-15",
    "title": "Building trust and collaboration",
    "format": "Essay · 250–400 words",
    "question": "Examine practical ways of building trust and collaboration between police and community members.",
    "guide": "Use community engagement, advisory structures, town hall meetings, transparency and accountability as covered in the notes."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-16",
    "title": "Communication and public engagement",
    "format": "Essay · 250–400 words",
    "question": "Discuss the role of communication and regular engagement in improving police-community relations.",
    "guide": "Draw on public information programmes, face-to-face contact, mass media and dialogue with community stakeholders."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-17",
    "title": "Police legitimacy and public cooperation",
    "format": "Essay · 250–400 words",
    "question": "Explain how public recognition of police legitimacy affects cooperation and security outcomes.",
    "guide": "Relate legitimacy to trust, impartiality, transparency and the challenges identified in the lecture note."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-18",
    "title": "Community policing and crime prevention",
    "format": "Essay · 250–400 words",
    "question": "Show how community policing can help prevent crime before it occurs.",
    "guide": "Discuss neighbourhood watch, community education, preventive measures, local partnerships and problem-oriented policing as stated in the notes."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-19",
    "title": "Applying police-community relations programmes",
    "format": "Essay · 250–400 words",
    "question": "A police division is experiencing public distrust and poor communication. Propose a response using the programmes and officers' duties in the lecture note.",
    "guide": "Apply public information, public relations and civic action programmes. Identify the relevant responsibilities of the Public Relations Officer and Civic Action Officer."
  },
  {
    "courseCode": "CSS 205",
    "id": "CSS205-20",
    "title": "Improving police-community relations",
    "format": "Essay · 250–400 words",
    "question": "Develop a practical plan for improving police-community relations in a Nigerian community using the lecture note.",
    "guide": "Organise the plan around trust, transparency, accountability, public engagement, police visibility, service delivery and collaboration. Keep recommendations tied to the course material."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-01",
    "title": "Meaning and nature of corruption",
    "format": "Essay · 250–400 words",
    "question": "Explain corruption as presented in the lecture note and discuss why it is described as an impairment of moral values.",
    "guide": "Use the lecturer's framing that corruption denies citizens what belongs to them and may occur beyond finance, including character, thoughts, relationships and family."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-02",
    "title": "Bribery and corruption",
    "format": "Essay · 250–400 words",
    "question": "Differentiate bribery from corruption while explaining why the lecture note says the line between them is not always clear.",
    "guide": "Explain bribery as payment in money or kind given or taken in a corrupt relationship. Do not assume the two terms are always identical."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-03",
    "title": "Definitions of corruption",
    "format": "Essay · 250–400 words",
    "question": "Discuss the definitional approaches to corruption presented in the lecture note.",
    "guide": "Include the note's definition involving unlawful use of official power or influence for private enrichment, and the IMF formulations of abuse of authority or trust for private benefit."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-04",
    "title": "Forms of corruption",
    "format": "Essay · 250–400 words",
    "question": "Explain the forms of corruption identified in the lecture note, including well-organised and chaotic corruption.",
    "guide": "Distinguish certainty of outcome and known bribe amount in well-organised corruption from uncertain outcomes and repeated demands in chaotic corruption."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-05",
    "title": "Corruption in Nigerian society",
    "format": "Essay · 250–400 words",
    "question": "Examine the manifestations of corruption in Nigerian society as described in the lecture note.",
    "guide": "Use the examples provided, such as slow movement of files, extortion, port congestion, ghost workers, election irregularities and diversion of public funds."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-06",
    "title": "Causes and persistence of corruption",
    "format": "Essay · 250–400 words",
    "question": "Discuss factors that contribute to the persistence of corruption, drawing strictly on the lecture note.",
    "guide": "Distinguish structural conditions from individual conduct where the note does so. Avoid introducing unsupported causes as lecturer statements."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-07",
    "title": "Consequences of corruption",
    "format": "Essay · 250–400 words",
    "question": "Examine the effects of corruption on public administration, the economy and Nigerian society.",
    "guide": "Include weakened public services, economic and organised crime, reduced investor confidence and intergenerational effects where discussed in the notes."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-08",
    "title": "Economic and financial crimes",
    "format": "Essay · 250–400 words",
    "question": "Define economic and financial crimes using the statutory description reproduced in the lecture note.",
    "guide": "Explain the note's description of non-violent illicit activity intended to earn wealth illegally and identify examples it lists, such as fraud, money laundering, embezzlement, smuggling and tax evasion."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-09",
    "title": "Money laundering",
    "format": "Essay · 250–400 words",
    "question": "Explain money laundering and discuss the stages or processes identified in the lecture note.",
    "guide": "Use the lecturer's sequence and terminology for placement, layering and integration where those terms appear. Explain each stage without adding operational instructions."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-10",
    "title": "Typologies of money laundering",
    "format": "Essay · 250–400 words",
    "question": "Discuss the money-laundering typologies identified in the lecture note.",
    "guide": "Use the exact typologies and descriptions in the lecturer's material; distinguish mixing illicit and legitimate funds from other methods covered there."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-11",
    "title": "Customer due diligence",
    "format": "Essay · 250–400 words",
    "question": "Explain the role of customer due diligence in preventing financial crimes.",
    "guide": "Discuss identifying and verifying customers, understanding the nature of customer relationships and monitoring activity as stated in the lecture note."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-12",
    "title": "Politically exposed persons",
    "format": "Essay · 250–400 words",
    "question": "Who are politically exposed persons (PEPs) according to the lecture note, and why do they receive particular attention in financial-crime prevention?",
    "guide": "Use the note's definition and categories. Do not extend the categories beyond what the supplied material states."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-13",
    "title": "Anti-corruption agencies in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Discuss the roles of the ICPC and EFCC in combating corruption and financial crimes in Nigeria.",
    "guide": "Explain the lecture note's distinction: ICPC focuses on corruption related to public bodies and public service, while EFCC investigates and prosecutes economic and financial crimes."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-14",
    "title": "Functions of the ICPC",
    "format": "Essay · 250–400 words",
    "question": "Outline and explain the functions of the Independent Corrupt Practices and Other Related Offences Commission listed in the lecture note.",
    "guide": "Cover receiving and investigating complaints, prosecution where appropriate, reviewing public-body systems, advising institutions, public education and fostering public support."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-15",
    "title": "Legal measures against corruption",
    "format": "Essay · 250–400 words",
    "question": "Discuss the laws and initiatives listed in the lecture note as measures against corruption and financial crimes in Nigeria.",
    "guide": "Use the specific Acts and dates as presented in the lecturer's note. Do not silently substitute updated legislation."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-16",
    "title": "Why anti-corruption laws may fail",
    "format": "Essay · 250–400 words",
    "question": "Explain the reasons given in the lecture note for the failure of laws to curb corruption effectively.",
    "guide": "Address inadequate resources, fragmented legal provisions, poverty, porous borders and protection for criminals, lack of political will and weak institutional capacity."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-17",
    "title": "Remedies for money laundering",
    "format": "Essay · 250–400 words",
    "question": "Discuss the remedies for money laundering identified in the lecture note.",
    "guide": "Use the lecturer's listed remedies and explain how they relate to prevention, detection, investigation and enforcement."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-18",
    "title": "International cooperation and financial crime",
    "format": "Essay · 250–400 words",
    "question": "Evaluate the role of international cooperation and anti-money-laundering measures in combating financial crimes.",
    "guide": "Separate the lecturer's note content from your own evaluation. Address cross-border dimensions only to the extent supported by the supplied material."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-19",
    "title": "Fintech and financial crime",
    "format": "Essay · 250–400 words",
    "question": "Discuss how financial technology and cryptocurrencies may create both opportunities and challenges for financial-crime prevention.",
    "guide": "Treat this as a class-discussion theme from the supplied presentation topics, not as a settled conclusion in the lecture notes."
  },
  {
    "courseCode": "CSS 209",
    "id": "CSS209-20",
    "title": "Corruption prevention in Nigeria",
    "format": "Essay · 250–400 words",
    "question": "Develop a structured plan for reducing corruption and financial crimes in Nigeria using the agencies, laws and institutional remedies covered in the notes.",
    "guide": "Connect each proposal to the lecture note's identified enforcement gaps, ICPC and EFCC functions, public education and implementation challenges."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-01",
    "title": "Meaning of correction",
    "format": "Essay · 250–400 words",
    "question": "Define correction in criminology and explain why it is regarded as the third arm of the criminal justice system.",
    "guide": "Use the notes' definition and distinguish custodial from non-custodial measures, including imprisonment, probation and parole."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-02",
    "title": "The correctional system",
    "format": "Essay · 250–400 words",
    "question": "Explain the correctional system and describe its place within the wider criminal justice system.",
    "guide": "Cover the network of institutions and agencies administering custodial sentences and community-based programmes after conviction."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-03",
    "title": "Correctional classification",
    "format": "Essay · 250–400 words",
    "question": "Discuss correctional classification and explain the factors considered when placing individuals in custody or supervision.",
    "guide": "Use the note's factors: offence seriousness, offending history, escape risk, danger to others, behaviour, institutional adjustment and rehabilitation needs."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-04",
    "title": "Maximum-security prisons",
    "format": "Essay · 250–400 words",
    "question": "Describe maximum-security prisons and explain the characteristics that distinguish them from other correctional facilities.",
    "guide": "Refer to high assessed security risk, extensive security arrangements, close supervision and restricted movement."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-05",
    "title": "Medium-security prisons",
    "format": "Essay · 250–400 words",
    "question": "Explain the purpose and features of medium-security prisons.",
    "guide": "Discuss controlled perimeters, moderate supervision and access to education, vocational training, recreation, healthcare and rehabilitation."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-06",
    "title": "Minimum-security prisons",
    "format": "Essay · 250–400 words",
    "question": "Discuss minimum-security institutions and the kinds of inmates and programmes associated with them.",
    "guide": "Use the notes' description of relatively low risk, fewer physical restrictions, productive work, education and rehabilitation. Do not classify juvenile facilities automatically as ordinary minimum-security prisons."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-07",
    "title": "Open prisons",
    "format": "Essay · 250–400 words",
    "question": "Explain open prisons and discuss their role in rehabilitation and reintegration.",
    "guide": "Address fewer physical restrictions, careful assessment of lower-risk inmates, trust, responsibility and authorised community activities."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-08",
    "title": "Federal prison system in the United States",
    "format": "Essay · 250–400 words",
    "question": "Trace the development of the Federal Bureau of Prisons as described in the notes.",
    "guide": "Include its formal establishment in 1930, Sanford Bates as first Director and the development of coordinated federal correctional administration."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-09",
    "title": "State prison systems in the United States",
    "format": "Essay · 250–400 words",
    "question": "Discuss the organisation and features of state prison systems in the United States.",
    "guide": "Explain that individual state governments administer them and use the note's examples of penitentiaries, reformatories, prison farms, industrial institutions and halfway houses."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-10",
    "title": "Halfway houses",
    "format": "Essay · 250–400 words",
    "question": "Explain the role of halfway houses in the correctional process.",
    "guide": "Use the notes' description of structured transitional settings supporting movement from custody to independent community living."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-11",
    "title": "Institutions for women",
    "format": "Essay · 250–400 words",
    "question": "Discuss the historical development of correctional institutions for women.",
    "guide": "Use the notes' account of separate sections, development of separate facilities and the work of Nicole Hahn Rafter. Avoid treating women's experiences as simply identical to men's."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-12",
    "title": "Historical stages of women's prisons",
    "format": "Essay · 250–400 words",
    "question": "Explain the three-stage framework for the historical development of women's prisons presented in the notes.",
    "guide": "Reproduce the stated periods and explain that the notes caution that this is a framework, not a universal chronology for every country."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-13",
    "title": "Sociology of punishment",
    "format": "Essay · 250–400 words",
    "question": "Explain how the sociology of punishment differs from the philosophy of punishment.",
    "guide": "Use the supplied CBT material's distinction between punishment as a social institution and punishment as a moral problem."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-14",
    "title": "Process of punishment",
    "format": "Essay · 250–400 words",
    "question": "Set out and explain the stages in the process of punishment in the order given in the supplied material.",
    "guide": "Use the sequence: making of laws, trial, conviction, sentencing and administration of penalties."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-15",
    "title": "Retribution",
    "format": "Essay · 250–400 words",
    "question": "Explain retribution as a rationale for punishment.",
    "guide": "Discuss the principle of proportional deserved punishment and the phrase 'an eye for an eye and a tooth for a tooth' as presented in the material."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-16",
    "title": "Deterrence and utilitarianism",
    "format": "Essay · 250–400 words",
    "question": "Discuss deterrence as a rationale for punishment and explain its utilitarian basis.",
    "guide": "Distinguish general deterrence from specific deterrence and identify Cesare Beccaria and Jeremy Bentham as the scholars linked in the notes."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-17",
    "title": "Incapacitation",
    "format": "Essay · 250–400 words",
    "question": "Explain incapacitation and show how physical restraint is intended to prevent further offending.",
    "guide": "Use the notes' emphasis on restricting opportunity to commit crime; distinguish this rationale from rehabilitation and deterrence."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-18",
    "title": "Rehabilitation",
    "format": "Essay · 250–400 words",
    "question": "Discuss rehabilitation as a rationale for punishment and correction.",
    "guide": "Explain the principle of change and the aim of helping an offender become law-abiding."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-19",
    "title": "Restorative justice",
    "format": "Essay · 250–400 words",
    "question": "Explain restorative justice and discuss the objectives and historical roots stated in the supplied material.",
    "guide": "Include repairing harm and the reference to ancient Hebrew justice as given in the notes."
  },
  {
    "courseCode": "CSS 217",
    "id": "CSS217-20",
    "title": "Means of punishment and non-custodial measures",
    "format": "Essay · 250–400 words",
    "question": "Discuss the means of punishment covered in the supplied material, including probation, suspended sentence, community service, forfeiture and capital punishment.",
    "guide": "Define each measure using the lecturer's wording. Include the note's concern about the possibility of executing an innocent person when discussing capital punishment."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-01",
    "title": "Meaning of security",
    "format": "Essay · 250–400 words",
    "question": "Explain the different ways security is conceptualised in the lecture note and state the course-specific definition.",
    "guide": "Include the lay definition as protection of life and property and the broader course framing involving freedom, peace, safety, participation, human rights, resources, health and secure systems."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-02",
    "title": "Basic elements of security",
    "format": "Essay · 250–400 words",
    "question": "Discuss the basic elements of security identified in the lecture note.",
    "guide": "Explain protection from danger and use the note's examples of physical security and cyber-security without extending the list as if it were quoted from the lecturer."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-03",
    "title": "Democracy",
    "format": "Essay · 250–400 words",
    "question": "Define democracy using the conceptual explanations in the lecture note.",
    "guide": "Discuss popular sovereignty, the people as the source of power, elections or referenda, majority decision-making and the position of minority views."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-04",
    "title": "Good governance",
    "format": "Essay · 250–400 words",
    "question": "Explain good governance and identify the principles emphasised in the lecture note.",
    "guide": "Include good leadership, rule of law, due process, accountability of political leadership to the electorate and transparency in government operations."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-05",
    "title": "Rule of law",
    "format": "Essay · 250–400 words",
    "question": "Discuss the rule of law as a defining characteristic of democracy and good governance.",
    "guide": "Use the note's principles: supremacy of law, equality before the law, inherent liberties, judicial independence, fair hearing and freedom from bias."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-06",
    "title": "Democracy and security",
    "format": "Essay · 250–400 words",
    "question": "Examine the relationship between democracy and security in Nigeria.",
    "guide": "Explain the notes' position that democracy and security mutually reinforce one another and that democratic governance supports security and human rights."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-07",
    "title": "Security sector governance",
    "format": "Essay · 250–400 words",
    "question": "Define security sector governance and explain its objectives.",
    "guide": "Use the note's framing of processes, structures and values for managing and overseeing security institutions under civilian authority, the rule of law and respect for human rights."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-08",
    "title": "Security sector reform",
    "format": "Essay · 250–400 words",
    "question": "Explain security sector reform (SSR) and discuss why it may be necessary.",
    "guide": "Use the note's definition of reforming or rebuilding dysfunctional or abusive security institutions to provide effective services under democratic principles."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-09",
    "title": "SSR and SSG",
    "format": "Essay · 250–400 words",
    "question": "Differentiate Security Sector Reform (SSR) from Security Sector Governance (SSG).",
    "guide": "SSR concerns reform or rebuilding; SSG concerns ongoing mechanisms and processes of oversight, management and accountability. Keep the distinction as set out in the notes."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-10",
    "title": "Civilian control of security institutions",
    "format": "Essay · 250–400 words",
    "question": "Discuss the importance of democratic civilian control over the security sector.",
    "guide": "Explain oversight by democratically legitimate political leaders and institutions, checks and balances and accountability to the public."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-11",
    "title": "Accountability and transparency",
    "format": "Essay · 250–400 words",
    "question": "Examine accountability and transparency as key aspects of democratic governance of the security sector.",
    "guide": "Relate them to public confidence, scrutiny of security institutions and transparent operation of public and private security providers."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-12",
    "title": "Legal and regulatory framework",
    "format": "Essay · 250–400 words",
    "question": "Explain why a legal and regulatory framework is required for democratic security-sector governance.",
    "guide": "Discuss clear rules governing security providers and the integration of democratic standards, accountability, human rights and the rule of law."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-13",
    "title": "Oversight and control",
    "format": "Essay · 250–400 words",
    "question": "Discuss the institutions and mechanisms that can oversee and control the security sector.",
    "guide": "Use the notes' references to parliamentary committees, anti-corruption bodies, human rights commissions, civil society, media and local government."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-14",
    "title": "Role of civil society and media",
    "format": "Essay · 250–400 words",
    "question": "Explain the role of civil society organisations and the media in security-sector governance and reform.",
    "guide": "Discuss advocacy for transparency, accountability, reform and contribution to public discourse as described in the notes."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-15",
    "title": "Professionalism and ethics",
    "format": "Essay · 250–400 words",
    "question": "Discuss the importance of professionalism and ethics among security-sector personnel.",
    "guide": "Relate professional conduct to human rights, rule of law, accountability and effective service delivery."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-16",
    "title": "Challenges to democratic security governance",
    "format": "Essay · 250–400 words",
    "question": "Examine the challenges hindering democracy and governance of the security sector in Nigeria.",
    "guide": "Cover weak and corrupt institutions, lack of transparency, socio-economic inequalities, politicisation, insecurity and terrorism, flawed elections, militarism and lack of public trust."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-17",
    "title": "Legacy of militarism",
    "format": "Essay · 250–400 words",
    "question": "Explain how the legacy of military rule affects democratic governance of the security sector.",
    "guide": "Use the notes' description of politicised institutions, opacity, personalised power and weak accountability to civilian authorities."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-18",
    "title": "Socio-economic inequality and insecurity",
    "format": "Essay · 250–400 words",
    "question": "Discuss how poverty, unemployment and inequality can affect security and democratic stability.",
    "guide": "Use the lecturer's links to criminal activity, insurgency, banditry, communal conflict and social unrest."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-19",
    "title": "Measures for improving security-sector governance",
    "format": "Essay · 250–400 words",
    "question": "Discuss the measures proposed in the lecture note for improving democracy and governance of the security sector.",
    "guide": "Include stronger democratic institutions, inclusive economic growth, security-sector reform, human rights and rule of law, citizen participation and transparency."
  },
  {
    "courseCode": "CSS 223",
    "id": "CSS223-20",
    "title": "International and regional cooperation",
    "format": "Essay · 250–400 words",
    "question": "Explain the role of international and regional cooperation in security-sector governance.",
    "guide": "Use the note's reference to regional cooperation through ECOWAS in addressing trans-boundary threats. Distinguish this from wider outside research."
  }
]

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
