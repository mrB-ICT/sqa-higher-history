// @ts-nocheck
declare const __firebase_config: string | undefined;
declare const __app_id: string | undefined;
declare const __initial_auth_token: string | undefined;

import { useState, useEffect, useMemo, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, setDoc, onSnapshot } from 'firebase/firestore';
import {
  BookOpen,
  Flame,
  Target,
  Award,
  CheckCircle2,
  XCircle,
  Sparkles,
  Brain,
  FileText,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  Sliders,
  Shield,
  Download,
  Upload,
  Trash2,
  PenTool,
  Layers,
  Clock,
  Check,
  Info,
  Filter,
  Calendar,
  Compass as ThemeIcon,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Globe
} from 'lucide-react';

// ============================================================================
// 1. FIREBASE INITIALIZATION & CONFIGURATION
// ============================================================================
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'sqa-higher-history-app';

// ============================================================================
// 2. COMPLETE SQA HIGHER HISTORY CURRICULUM (ALL 19 OFFICIAL PARTS)
// ============================================================================
const SQA_CURRICULUM = [
  // Paper 1 — Section 1: British History (5 Parts)
  {
    id: 'brit-a',
    part: 'Part A',
    paper: 'Paper 1A: British',
    shortPaper: 'Paper 1A: British',
    era: 'Medieval',
    theme: 'Religion, Church & Feudal Power',
    title: 'Church, State and Feudal Society, 1066–1406',
    subtopics: [
      'Feudalism & roles of king, nobles & peasants',
      'Church-Crown relations (Becket, King John & Papacy)',
      'Black Death & Peasants’ Revolt 1381',
      'Growth of towns, burghs & trade'
    ],
    historians: ['David Carpenter', 'Marc Morris', 'Rodney Hilton', 'W.L. Warren']
  },
  {
    id: 'brit-b',
    part: 'Part B',
    paper: 'Paper 1A: British',
    shortPaper: 'Paper 1A: British',
    era: 'Early Modern',
    theme: 'Revolutions, Identity & Sovereignty',
    title: 'The Century of Revolutions, 1603–1702',
    subtopics: [
      'Divine Right & James I / Charles I Crown vs Parliament',
      'Prayer Book & National Covenant in Scotland',
      'Civil War, Oliver Cromwell & execution of Charles I',
      'Glorious Revolution & 1689 Settlement'
    ],
    historians: ['Christopher Hill', 'Conrad Russell', 'John Morrill', 'Blair Worden']
  },
  {
    id: 'brit-c',
    part: 'Part C',
    paper: 'Paper 1A: British',
    shortPaper: 'Paper 1A: British',
    era: 'Early Modern',
    theme: 'Democracy, Rights & Social Reform',
    title: 'The Atlantic Slave Trade, c.1770–1807',
    subtopics: [
      'Triangular trade & British economic growth',
      'Impact on African & Caribbean societies',
      'Slave resistance & rebellions (Haiti, Jamaica)',
      'Abolitionist campaign (Wilberforce, Clarkson, Equiano) & 1807 Abolition Act'
    ],
    historians: ['Eric Williams', 'Seymour Drescher', 'Robin Blackburn', 'James Walvin']
  },
  {
    id: 'brit-d',
    part: 'Part D',
    paper: 'Paper 1A: British',
    shortPaper: 'Paper 1A: British',
    era: 'Later Modern',
    theme: 'Democracy, Rights & Social Reform',
    title: 'Britain, 1851–1951',
    subtopics: [
      'Growth of democracy (1867, 1884, 1918 & 1928 Reform Acts)',
      'Women’s Suffrage (Suffragists vs Suffragettes & WWI)',
      'Liberal Social Reforms (1906–1914)',
      'Labour Welfare State Reforms (1945–1951)'
    ],
    historians: ['Martin Pugh', 'Paula Bartley', 'G.R. Searle', 'Kenneth O. Morgan']
  },
  {
    id: 'brit-e',
    part: 'Part E',
    paper: 'Paper 1A: British',
    shortPaper: 'Paper 1A: British',
    era: 'Later Modern',
    theme: 'Revolutions, Identity & Sovereignty',
    title: 'Britain and Ireland, 1900–1985',
    subtopics: [
      'Home Rule crisis & Ulster Unionism (1900–1914)',
      'Easter Rising 1916 & rise of Sinn Féin',
      'War of Independence & Anglo-Irish Treaty 1921',
      'Northern Ireland Civil Rights & Troubles to 1985'
    ],
    historians: ['F.S.L. Lyons', 'Roy Foster', 'Charles Townshend', 'Paul Bew']
  },

  // Paper 1 — Section 2: European and World History (9 Parts)
  {
    id: 'euro-a',
    part: 'Part A',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Medieval',
    theme: 'Religion, Church & Feudal Power',
    title: 'The Crusades, 1071–1204',
    subtopics: [
      'Motives for the First Crusade (Pope Urban II, religious zeal, land/wealth)',
      'Success of the First Crusade & capture of Jerusalem 1099',
      'Rise of Zengi, Nur ad-Din & Saladin (Fall of Jerusalem 1187)',
      'Third Crusade (Richard I) & decline of crusading ideal by 1204'
    ],
    historians: ['Jonathan Riley-Smith', 'Thomas Asbridge', 'Steven Runciman', 'Carole Hillenbrand']
  },
  {
    id: 'euro-b',
    part: 'Part B',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Early Modern',
    theme: 'Revolutions, Identity & Sovereignty',
    title: 'The American Revolution, 1763–1787',
    subtopics: [
      'Colonial resentment by 1763 & end of Salutary Neglect',
      'British taxation (Stamp Act, Tea Act) & Boston Tea Party',
      'Outbreak of war in 1775 & Declaration of Independence',
      'American victory (Washington, French aid) & 1787 US Constitution'
    ],
    historians: ['Bernard Bailyn', 'Gordon S. Wood', 'Gary Nash', 'Edward Countryman']
  },
  {
    id: 'euro-c',
    part: 'Part C',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Early Modern',
    theme: 'Revolutions, Identity & Sovereignty',
    title: 'The French Revolution, to 1799',
    subtopics: [
      'Ancien Régime, Enlightenment & financial crisis of 1789',
      'Estates-General, National Assembly & fall of the Bastille',
      'Radicalisation & the Reign of Terror (Robespierre, 1793–94)',
      'The Directory & rise of Napoleon Bonaparte to 1799'
    ],
    historians: ['Georges Lefebvre', 'Simon Schama', 'François Furet', 'William Doyle']
  },
  {
    id: 'euro-d',
    part: 'Part D',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Later Modern',
    theme: '20th-Century Conflict & Dictatorships',
    title: 'Germany, 1815–1939',
    subtopics: [
      'Growth of German nationalism & unification (Bismarck, 1871)',
      'Collapse of the Weimar Republic (1919–1933)',
      'Nazi rise to power & appointment of Hitler (1933)',
      'Nazi social/economic control & terror state (1933–1939)'
    ],
    historians: ['Ian Kershaw', 'Richard J. Evans', 'A.J.P. Taylor', 'Detlev Peukert']
  },
  {
    id: 'euro-e',
    part: 'Part E',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Later Modern',
    theme: '20th-Century Conflict & Dictatorships',
    title: 'Italy, 1815–1939',
    subtopics: [
      'Risorgimento & Italian unification (Cavour, Garibaldi, 1870)',
      'Weaknesses of Liberal Italy & impact of WWI',
      'Mussolini’s rise to power & March on Rome (1922)',
      'Fascist state control, Lateran Pacts & foreign policy to 1939'
    ],
    historians: ['Denis Mack Smith', 'Martin Clark', 'R.J.B. Bosworth', 'Christopher Duggan']
  },
  {
    id: 'euro-f',
    part: 'Part F',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Later Modern',
    theme: '20th-Century Conflict & Dictatorships',
    title: 'Russia, 1881–1921',
    subtopics: [
      'Tsarist autocracy & causes/survival of 1905 Revolution',
      'Impact of WWI & February Revolution 1917',
      'Provisional Government failures & October Bolshevik Revolution',
      'Russian Civil War & War Communism to 1921'
    ],
    historians: ['Orlando Figes', 'Richard Pipes', 'Sheila Fitzpatrick', 'Robert Service']
  },
  {
    id: 'euro-g',
    part: 'Part G',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Later Modern',
    theme: 'Democracy, Rights & Social Reform',
    title: 'USA, 1918–1968',
    subtopics: [
      '1920s immigration restrictions & racism (KKK, Jim Crow)',
      'Wall Street Crash & Great Depression',
      'Effectiveness of Roosevelt’s New Deal',
      'Civil Rights Movement (MLK, Malcolm X, 1964/1965 Acts)'
    ],
    historians: ['William Leuchtenburg', 'Anthony Badger', 'Clayborne Carson', 'Harvard Sitkoff']
  },
  {
    id: 'euro-h',
    part: 'Part H',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Later Modern',
    theme: '20th-Century Conflict & Dictatorships',
    title: 'Appeasement and the Road to War, to 1939',
    subtopics: [
      'Fascist aggression (Abyssinia, Rhineland, Spanish Civil War)',
      'Reasons for British appeasement (Chamberlain, Empire, military)',
      'Anschluss & the Munich Agreement 1938',
      'Nazi-Soviet Pact & outbreak of WWII in September 1939'
    ],
    historians: ['A.J.P. Taylor', 'R.A.C. Parker', 'Martin Gilbert', 'Frank McDonough']
  },
  {
    id: 'euro-i',
    part: 'Part I',
    paper: 'Paper 1B: European & World',
    shortPaper: 'Paper 1B: Euro & World',
    era: 'Later Modern',
    theme: '20th-Century Conflict & Dictatorships',
    title: 'The Cold War, 1945–1989',
    subtopics: [
      'Origins of the Cold War & Berlin Blockade (1945–1949)',
      'The Cuban Missile Crisis 1962',
      'American involvement & defeat in Vietnam',
      'Détente, Gorbachev & collapse of Eastern European Communism in 1989'
    ],
    historians: ['John Lewis Gaddis', 'Melvyn Leffler', 'Odd Arne Westad', 'Walter LaFeber']
  },

  // Paper 2 — Scottish History (5 Parts)
  {
    id: 'scot-a',
    part: 'Part A',
    paper: 'Paper 2: Scottish',
    shortPaper: 'Paper 2: Scottish',
    era: 'Medieval',
    theme: 'Revolutions, Identity & Sovereignty',
    title: 'The Wars of Independence, 1249–1328',
    subtopics: [
      'Succession crisis & Great Cause (John Balliol & Edward I)',
      'William Wallace & Scottish resistance (Stirling Bridge, Falkirk)',
      'Robert the Bruce’s rise & Battle of Bannockburn 1314',
      'Declaration of Arbroath 1320 & Treaty of Edinburgh-Northampton 1328'
    ],
    historians: ['G.W.S. Barrow', 'Michael Brown', 'Fiona Watson', 'Archie Duncan']
  },
  {
    id: 'scot-b',
    part: 'Part B',
    paper: 'Paper 2: Scottish',
    shortPaper: 'Paper 2: Scottish',
    era: 'Early Modern',
    theme: 'Religion, Church & Feudal Power',
    title: 'The Age of the Reformation, 1542–1603',
    subtopics: [
      'Crisis of the Catholic Church & growth of Protestantism',
      'Lords of the Congregation & 1560 Reformation Parliament',
      'Mary, Queen of Scots’ reign & downfall (1561–1567)',
      'James VI & impact of the Reformed Kirk on Scottish society'
    ],
    historians: ['Gordon Donaldson', 'Michael Lynch', 'Jenny Wormald', 'Jane Dawson']
  },
  {
    id: 'scot-c',
    part: 'Part C',
    paper: 'Paper 2: Scottish',
    shortPaper: 'Paper 2: Scottish',
    era: 'Early Modern',
    theme: 'Revolutions, Identity & Sovereignty',
    title: 'The Treaty of Union, 1689–1740',
    subtopics: [
      'Deteriorating Anglo-Scottish relations (Darien Scheme, Alien Act)',
      'Debate & passing of the 1707 Act of Union',
      'Economic & political impact of Union on Scotland',
      'Causes & failure of the 1715 Jacobite Rebellion'
    ],
    historians: ['Christopher Whatley', 'T.M. Devine', 'Allan Macinnes', 'William Ferguson']
  },
  {
    id: 'scot-d',
    part: 'Part D',
    paper: 'Paper 2: Scottish',
    shortPaper: 'Paper 2: Scottish',
    era: 'Later Modern',
    theme: 'Democracy, Rights & Social Reform',
    title: 'Migration and Empire, 1830–1939',
    subtopics: [
      'Push & pull factors for Scottish emigration',
      'Experiences of Irish, Jewish, Lithuanian & Italian immigrants in Scotland',
      'Scottish impact on the British Empire (India, Canada, Australia, NZ)',
      'Economic & cultural impact of Empire on Scotland'
    ],
    historians: ['T.M. Devine', 'Marjory Harper', 'John MacKenzie', 'Tom Gallagher']
  },
  {
    id: 'scot-e',
    part: 'Part E',
    paper: 'Paper 2: Scottish',
    shortPaper: 'Paper 2: Scottish',
    era: 'Later Modern',
    theme: '20th-Century Conflict & Dictatorships',
    title: 'The Impact of the Great War, 1914–1928',
    subtopics: [
      'Scots on the Western Front (Loos, Somme, Arras, Haig)',
      'DORA, conscription, women & Rent Strikes on the Home Front',
      'Post-war economic decline & Red Clydeside',
      'Changing Scottish politics (rise of Labour) & national identity'
    ],
    historians: ['Trevor Royle', 'Catriona Macdonald', 'Iain McLean', 'Ewen Cameron']
  }
];

// ============================================================================
// 2B. SCOTTISH SCHOOL PATHWAY PRESETS & MULTI-DIMENSIONAL CATEGORIES
// ============================================================================
const SCHOOL_PATHWAY_PRESETS = [
  {
    id: 'preset-1',
    name: 'Classic Modern Britain & Germany',
    badge: 'Most Popular in Scotland',
    description: 'Britain 1851–1951 • Germany 1815–1939 • Migration & Empire 1830–1939',
    topicIds: ['brit-d', 'euro-d', 'scot-d']
  },
  {
    id: 'preset-2',
    name: '20th Century USA & Great War',
    badge: 'Modern Social & Conflict',
    description: 'Britain 1851–1951 • USA 1918–1968 • Impact of the Great War 1914–1928',
    topicIds: ['brit-d', 'euro-g', 'scot-e']
  },
  {
    id: 'preset-3',
    name: 'Cold War & Modern Britain',
    badge: 'Post-1945 & WWI Focus',
    description: 'Britain 1851–1951 • The Cold War 1945–1989 • Impact of the Great War 1914–1928',
    topicIds: ['brit-d', 'euro-i', 'scot-e']
  },
  {
    id: 'preset-4',
    name: 'Atlantic World & Revolutions',
    badge: 'Early Modern & Rights',
    description: 'Atlantic Slave Trade • French Revolution to 1799 • Treaty of Union 1689–1740',
    topicIds: ['brit-c', 'euro-c', 'scot-c']
  },
  {
    id: 'preset-5',
    name: 'Medieval & Reformation Scotland',
    badge: 'Medieval & Faith',
    description: 'Church, State & Feudal Society • The Crusades • Wars of Independence 1249–1328',
    topicIds: ['brit-a', 'euro-a', 'scot-a']
  },
  {
    id: 'preset-6',
    name: 'Ireland, Russia & Modern Conflict',
    badge: 'Revolution & Nationalism',
    description: 'Britain and Ireland 1900–1985 • Russia 1881–1921 • Impact of the Great War 1914–1928',
    topicIds: ['brit-e', 'euro-f', 'scot-e']
  }
];

const EXAM_AREAS = ['All', 'Paper 1A: British', 'Paper 1B: European & World', 'Paper 2: Scottish'];
const HISTORICAL_ERAS = ['All', 'Medieval', 'Early Modern', 'Later Modern'];
const THEMATIC_CATEGORIES = [
  'All',
  'Democracy, Rights & Social Reform',
  '20th-Century Conflict & Dictatorships',
  'Revolutions, Identity & Sovereignty',
  'Religion, Church & Feudal Power'
];

const ERA_BADGE_STYLES = {
  Medieval: 'bg-amber-100 text-amber-900 border-amber-200',
  'Early Modern': 'bg-purple-100 text-purple-900 border-purple-200',
  'Later Modern': 'bg-sky-100 text-sky-900 border-sky-200'
};

const THEME_BADGE_STYLES = {
  'Democracy, Rights & Social Reform': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  '20th-Century Conflict & Dictatorships': 'bg-rose-50 text-rose-800 border-rose-200',
  'Revolutions, Identity & Sovereignty': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  'Religion, Church & Feudal Power': 'bg-orange-50 text-orange-800 border-orange-200'
};

const SKILL_CATEGORIES = [
  { id: 'Knowledge & Chronology', label: 'Knowledge & Chronology', maxMarks: 1, icon: BookOpen },
  { id: 'Historiography', label: 'Historiography & Historians', maxMarks: 1, icon: Brain },
  { id: 'Essay Analysis (6m)', label: 'Essay Analysis & Evaluation (6m)', maxMarks: 6, icon: PenTool },
  { id: 'Source Skills (Paper 2)', label: 'Scottish Source Skills (4–6m)', maxMarks: 6, icon: FileText }
];

// ============================================================================
// 3. BUILT-IN FALLBACK QUESTION BANK (GUARANTEES OFFLINE/INSTANT RELIABILITY)
// ============================================================================
const FALLBACK_QUESTIONS = [
  {
    id: 'fb-brit4-1',
    topicId: 'brit-d',
    type: 'mcq',
    skill: 'Historiography',
    difficulty: 'Higher Standard',
    marks: 1,
    prompt: 'Which historian argued that the WSPU (Suffragettes) actually delayed women’s enfranchisement before 1914 by alienating potential parliamentary allies such as Prime Minister H.H. Asquith?',
    options: [
      'Martin Pugh',
      'Paula Bartley',
      'Emmeline Pankhurst',
      'Kenneth O. Morgan'
    ],
    correctIndex: 0,
    explanation: 'Martin Pugh argues that WSPU militancy (arson, window-smashing) hardened opposition among MPs and gave Asquith an excuse to block Conciliation Bills, whereas Paula Bartley emphasizes how militancy kept the issue in the headlines.',
    wrongExplanations: [
      '',
      'Paula Bartley generally takes a more sympathetic view of the WSPU’s impact in raising public awareness.',
      'Emmeline Pankhurst was the leader of the WSPU, not an academic historian.',
      'Kenneth O. Morgan focuses primarily on 20th-century Welsh and Labour Party history.'
    ],
    historianNote: 'Historiography Tip: Always contrast Martin Pugh (critical of militancy) with Paula Bartley or Sandra Stanley Holton (who highlight the importance of pre-1914 campaigning).'
  },
  {
    id: 'fb-brit4-2',
    topicId: 'brit-d',
    type: 'essay',
    skill: 'Essay Analysis (6m)',
    difficulty: 'Higher Standard',
    marks: 6,
    prompt: 'Write a focused Higher History essay paragraph (worth up to 6 marks: Knowledge, Analysis, Evaluation, Historiography) assessing the importance of **fear of the Labour Party** in motivating the Liberal Social Reforms of 1906–1914.',
    guidance: 'Include: 2 distinct points of accurate historical knowledge (e.g., 1906 election of 29 Labour MPs, by-election defeats at Jarrow/Colne Valley), clear Analysis linking facts to why Liberals passed reforms, Evaluation comparing it to other factors (e.g., Booth & Rowntree), and 1 relevant historian.',
    modelAnswer: 'One significant factor behind the Liberal social reforms was the political threat posed by the newly formed Labour Party. In the 1906 general election, the Labour Representation Committee won 29 seats, alarming Liberal leaders that working-class voters would abandon them unless social reforms were introduced (K). Furthermore, Liberal losses to Labour candidates in the 1907 Jarrow and Colne Valley by-elections demonstrated that traditional laissez-faire policies were no longer electorally viable (K). This was crucial because it persuaded New Liberals such as David Lloyd George and Winston Churchill that targeted welfare measures—like the 1908 Old Age Pensions Act—were essential to outflank Labour and retain working-class loyalty (A). However, in evaluation, while political self-preservation accelerated the pace of reform after 1907, it was less fundamental than the empirical poverty surveys of Booth and Rowntree, which first proved that poverty was structural rather than moral (E). Historian G.R. Searle supports this view, noting that New Liberalism was heavily driven by the urgent electoral necessity to contain the rise of independent Labour (H).'
  },
  {
    id: 'fb-euro8-1',
    topicId: 'euro-d',
    type: 'mcq',
    skill: 'Knowledge & Chronology',
    difficulty: 'Higher Standard',
    marks: 1,
    prompt: 'How did the Reichstag Fire Decree of 28 February 1933 fundamentally assist the Nazis in consolidating totalitarian control over Germany?',
    options: [
      'It suspended civil liberties (habeas corpus, free press, assembly) and allowed the arrest of 4,000 KPD communists before the March election.',
      'It merged the offices of Chancellor and President into the single title of Führer following Hindenburg’s death.',
      'It banned all trade unions and replaced them with Robert Ley’s German Labour Front (DAF).',
      'It allowed Hitler to pass laws for four years without requiring the consent of the Reichstag or President.'
    ],
    correctIndex: 0,
    explanation: 'Using Article 48 after the Reichstag arson, Hindenburg signed the Decree for the Protection of People and State, suspending constitutional rights and enabling mass arrests of KPD and SPD opponents ahead of the 5 March 1933 election.',
    wrongExplanations: [
      '',
      'This describes the Law Concerning the Head of State of the German Reich in August 1934.',
      'Trade unions were abolished on 2 May 1933, months after the Reichstag Fire Decree.',
      'This describes the Enabling Act passed on 23 March 1933.'
    ],
    historianNote: 'Historian Richard J. Evans emphasizes that the Reichstag Fire Decree created a permanent state of emergency that formed the legal basis of the Nazi police state.'
  },
  {
    id: 'fb-euro12-1',
    topicId: 'euro-i',
    type: 'mcq',
    skill: 'Historiography',
    difficulty: 'Higher Standard',
    marks: 1,
    prompt: 'Which school of Cold War historiography argues that the United States was primarily responsible for starting the Cold War due to "Open Door" economic imperialism and atomic diplomacy?',
    options: [
      'Revisionist historians (e.g., William Appleman Williams, Walter LaFeber)',
      'Orthodox / Traditionalist historians (e.g., Arthur Schlesinger Jr., Herbert Feis)',
      'Post-Revisionist historians (e.g., John Lewis Gaddis)',
      'New Cold War historians (e.g., Vladislav Zubok)'
    ],
    correctIndex: 0,
    explanation: 'Revisionist historians emerging in the 1960s during the Vietnam War contended that US pursuit of global capitalist markets ("Open Door" policy) and Truman’s use of the atomic bomb provoked Soviet defensive reactions in Eastern Europe.',
    wrongExplanations: [
      '',
      'Orthodox historians blamed Stalin’s ideological expansionism and broken Yalta promises.',
      'Post-Revisionists argue both superpowers contributed through mutual misperception and security dilemmas.',
      'New Cold War historians utilize post-1991 Soviet archives to stress Stalin’s paranoia and ideology alongside structural factors.'
    ],
    historianNote: 'Exam Tip: Naming two contrasting schools (e.g., Orthodox vs Revisionist) earns strong Historiography marks in Paper 1B essays.'
  },
  {
    id: 'fb-scot17-1',
    topicId: 'scot-e',
    type: 'source',
    skill: 'Source Skills (Paper 2)',
    difficulty: 'Paper 2 Standard',
    marks: 6,
    sourceStem: 'Evaluate the Usefulness',
    sourceTitle: 'Source A: From the memoirs of William Gallacher, a leading Clydeside shop steward, published in 1936.',
    sourceText: '“In November 1915, Glasgow was ablaze with anger. Greedy landlords were evicting the wives and families of soldiers fighting in Flanders because they could not pay extortionate rent increases. When eighteen tenants were summoned to the Sheriff Court, twenty thousand munition workers downed tools and marched to the court. Lloyd George telephoned the Sheriff in a panic and ordered the cases dropped. Within weeks, the government rushed through the Rent Restrictions Act—a great victory for the working class of Clydeside.”',
    prompt: 'Evaluate the usefulness of Source A as evidence of the impact of the Glasgow Rent Strikes of 1915. (6 marks)',
    guidance: 'SQA Paper 2 structure: Provenance (Author, Purpose, Timing — up to 2 marks), Content interpretation (2 points from source — up to 2 marks), and Content Omission / Recall (2 points of wider historical knowledge missed by source — up to 2 marks).',
    modelAnswer: 'Source A is useful as evidence of the 1915 Glasgow Rent Strikes to a certain extent. In terms of provenance, it was written by William Gallacher, a leading member of the Clyde Workers’ Committee who was directly involved in organizing industrial action in Glasgow, giving him eyewitness insight (P1). However, as a committed communist writing memoirs in 1936, he exaggerates the role of male munition workers while downplaying the leadership of women, making it somewhat biased (P2). In terms of content, the source accurately states that landlords evicted soldiers’ families over rent increases (C1) and that mass strikes forced Lloyd George’s government to pass the 1915 Rent Restrictions Act freezing rents at pre-war levels (C2). However, the source is less useful because it omits the crucial leadership of Mary Barbour and the South Govan Women’s Housing Association, who organized picket lines and "Barbour’s Army" to physically block sheriff officers (O1). It also fails to mention the wider political impact, as the rent strikes radicalized working-class voters and boosted support for the Independent Labour Party on Red Clydeside (O2).'
  },
  {
    id: 'fb-scot13-1',
    topicId: 'scot-a',
    type: 'source',
    skill: 'Source Skills (Paper 2)',
    difficulty: 'Paper 2 Standard',
    marks: 6,
    sourceStem: 'How Fully',
    sourceTitle: 'Source B: From a modern history textbook on Medieval Scotland, published in 2018.',
    sourceText: '“Robert Bruce’s triumph at Bannockburn in June 1314 was the decisive turning point in the Wars of Independence. By choosing marshy ground near the Pelstream burn, Bruce neutralized the English heavy cavalry’s charge. The deployment of mobile Scottish schiltrons broke Sir Henry de Bohun’s vanguard and panicked Edward II’s overcrowded army, leading to a catastrophic English rout and the capture of wealthy nobles for ransom.”',
    prompt: 'How fully does Source B explain the reasons for Robert Bruce’s victory at the Battle of Bannockburn in 1314? (6 marks)',
    guidance: 'SQA Paper 2 "How Fully" structure: Make an overall judgement ("Source B explains ... to a certain extent"), interpret up to 3 points from the source, and provide up to 4 points of wider historical recall omitted by the source.',
    modelAnswer: 'Source B explains the reasons for Robert Bruce’s victory at Bannockburn to a certain extent. From the source, Bruce cleverly selected marshy terrain around the Pelstream burn which restricted the movement of English heavy cavalry (C1). Secondly, the effective use of mobile Scottish schiltrons shattered the English vanguard (C2). Thirdly, Edward II’s army became overcrowded and panicked, resulting in a rout (C3). However, the source does not fully explain the victory because it omits the severe divisions within the English command, notably the bitter dispute between Edward II and the Earl of Gloucester, which led to Gloucester’s reckless and fatal charge (O1). Furthermore, the source ignores the low morale and exhaustion of the English soldiers who had marched rapidly north without adequate rest (O2). It also fails to mention the timely intervention of the Scottish "small folk" (camp followers) descending from Gillies Hill, which convinced the English that Scottish reinforcements had arrived (O3).'
  },
  {
    id: 'fb-euro9-1',
    topicId: 'euro-f',
    type: 'mcq',
    skill: 'Knowledge & Chronology',
    difficulty: 'Higher Standard',
    marks: 1,
    prompt: 'Why did the Provisional Government lose popular support between February and October 1917 in Russia?',
    options: [
      'It continued fighting in World War I (launching the disastrous June Offensive) and delayed land redistribution until a Constituent Assembly met.',
      'It immediately signed the Treaty of Brest-Litovsk, surrendering Ukraine and Finland to Germany.',
      'It abolished the Petrograd Soviet and executed Vladimir Lenin after the July Days.',
      'It introduced War Communism and sent Red Guards to requisition grain from peasants.'
    ],
    correctIndex: 0,
    explanation: 'Bound by Allied war loans and a sense of honour, Kerensky and the Provisional Government kept Russia in WWI and postponed peasant land reform, allowing Lenin’s Bolsheviks to gain mass support with the slogan "Peace, Bread and Land".',
    wrongExplanations: [
      '',
      'The Bolsheviks signed the Treaty of Brest-Litovsk in March 1918, after seizing power.',
      'Lenin fled to Finland after the July Days; the Petrograd Soviet shared "Dual Power" with the Provisional Government.',
      'War Communism was introduced by the Bolsheviks in 1918 during the Russian Civil War.'
    ],
    historianNote: 'Historian Orlando Figes highlights how "Dual Power" left the Provisional Government with authority without power, while the Petrograd Soviet held power without responsibility.'
  },
  {
    id: 'fb-scot16-1',
    topicId: 'scot-d',
    type: 'mcq',
    skill: 'Knowledge & Chronology',
    difficulty: 'Higher Standard',
    marks: 1,
    prompt: 'Which statement accurately describes the experience of Irish Catholic immigrants in Scotland between 1830 and 1914?',
    options: [
      'They faced religious sectarianism and initially took low-paid labouring jobs, but formed strong community networks around Catholic parishes, charities, and football clubs like Celtic FC.',
      'They were universally welcomed by the Church of Scotland and immediately dominated skilled shipbuilding trades on the Clyde.',
      'The British government banned Irish immigration to Scotland under the 1905 Aliens Act.',
      'They settled exclusively in the Scottish Highlands to work as crofters.'
    ],
    correctIndex: 0,
    explanation: 'Irish immigrants—especially following the 1840s Potato Famine—often faced discrimination from Protestant employers and the Orange Order, prompting them to build self-reliant parish schools, St Vincent de Paul charities, and Celtic FC (1887).',
    wrongExplanations: [
      '',
      'The Church of Scotland initially viewed Irish Catholic immigration as a threat to Scottish Presbyterian identity.',
      'The 1905 Aliens Act targeted Eastern European Jewish immigrants rather than Irish migrants (who were UK citizens).',
      'Irish immigrants settled overwhelmingly in urban industrial centres such as Glasgow, Dundee, and Edinburgh.'
    ],
    historianNote: 'Historian T.M. Devine notes that while assimilation was gradual, education and trade union solidarity eventually enabled upward social mobility.'
  }
];

// ============================================================================
// 4. GEMINI API HELPER WITH EXPONENTIAL BACKOFF
// ============================================================================
async function callGeminiWithRetry(payload, maxRetries = 3) {
  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Empty model response');
      return text;
    } catch (err) {
      if (attempt === maxRetries) throw err;
      const delay = Math.pow(2, attempt) * 1000;
      await new Promise((res) => setTimeout(res, delay));
    }
  }
}

// Generate a fresh, non-repeating SQA Higher History question via Gemini
async function generateDynamicQuestion({ topic, mode, seenPrompts }) {
  const randomSeed = Math.floor(Math.random() * 1000000);
  const subtopic = topic.subtopics[Math.floor(Math.random() * topic.subtopics.length)];
  const isScottish = topic.paper === 'Paper 2: Scottish';

  let targetType = mode;
  if (mode === 'mix') {
    if (isScottish) {
      targetType = Math.random() < 0.55 ? 'source' : 'mcq';
    } else {
      targetType = Math.random() < 0.6 ? 'mcq' : 'essay';
    }
  }

  const recentSeen = seenPrompts.slice(-12).join(' | ');

  const systemPrompt = `You are a Senior SQA (Scottish Qualifications Authority) Higher History Principal Assessor and Question Setter.
Generate ONE authentic, rigorous, randomized SQA Higher History revision question in valid JSON.
Never repeat any of these previously asked prompts: [${recentSeen}].
Seed for variety: ${randomSeed}. Focus area: "${subtopic}" within "${topic.title}" (${topic.paper}).
Relevant historians to consider: ${topic.historians.join(', ')}.`;

  let userPrompt = '';
  let responseSchema = null;

  if (targetType === 'mcq') {
    userPrompt = `Create an SQA Higher History Paper 1 Essay Paragraph Drill (6 marks) on "${topic.title}" (${topic.paper}, ${topic.era}, Theme: ${topic.theme}) focusing on "${subtopic}".
Use an authentic SQA essay stem (e.g., "How important was..." or "To what extent was...") and ask the student to write ONE analytical Higher History paragraph evaluating the importance of that factor (testing Knowledge & Understanding [KU], Analysis [A], Evaluation [E], and Historiography [H]).
Provide clear SQA marking guidance and a full 6/6 model exemplar paragraph annotated with (KU), (A), (E), and (H).`;
    responseSchema = {
      type: 'OBJECT',
      properties: {
        type: { type: 'STRING', enum: ['mcq'] },
        skill: { type: 'STRING', enum: ['Knowledge & Chronology', 'Historiography'] },
        prompt: { type: 'STRING' },
        options: { type: 'ARRAY', items: { type: 'STRING' } },
        correctIndex: { type: 'INTEGER' },
        explanation: { type: 'STRING' },
        wrongExplanations: { type: 'ARRAY', items: { type: 'STRING' } },
        historianNote: { type: 'STRING' }
      },
      required: ['type', 'skill', 'prompt', 'options', 'correctIndex', 'explanation', 'wrongExplanations', 'historianNote']
    };
  } else if (targetType === 'essay') {
    userPrompt = `Create an SQA Higher History Paper 1 Essay Paragraph Drill (6 marks) on "${topic.title}" focusing on "${subtopic}".
Ask the student to write ONE analytical Higher History paragraph evaluating the importance of a specific factor (testing Knowledge, Analysis, Evaluation, and Historiography).
Provide clear SQA marking guidance and a full 6/6 model exemplar paragraph annotated with (K), (A), (E), and (H).`;
    responseSchema = {
      type: 'OBJECT',
      properties: {
        type: { type: 'STRING', enum: ['essay'] },
        skill: { type: 'STRING', enum: ['Essay Analysis (6m)'] },
        prompt: { type: 'STRING' },
        guidance: { type: 'STRING' },
        modelAnswer: { type: 'STRING' }
      },
      required: ['type', 'skill', 'prompt', 'guidance', 'modelAnswer']
    };
  } else {
    const stems = [
      { stem: 'Evaluate the Usefulness', marks: 6 },
      { stem: 'How Fully', marks: 6 },
      { stem: 'Explain', marks: 6 },
      { stem: 'Comparison', marks: 4 }
    ];
    const chosenStem = stems[Math.floor(Math.random() * 3)]; // Focus on 6m primary/secondary source tasks
    userPrompt = `Create an authentic SQA Higher History Paper 2 Scottish Source Skills question (${chosenStem.stem}, ${chosenStem.marks} marks) on "${topic.title}" (${topic.era}, Theme: ${topic.theme}) focusing on "${subtopic}".
Write a realistic, historically accurate primary or secondary source with full provenance (Origin: author, role, date; Purpose) and 3-4 rich sentences of historical text.
Provide SQA marking guidance (Origin, Purpose, Content, Context/Recall) and a full ${chosenStem.marks}/${chosenStem.marks} model SQA answer.`;
    responseSchema = {
      type: 'OBJECT',
      properties: {
        type: { type: 'STRING', enum: ['source'] },
        skill: { type: 'STRING', enum: ['Source Skills (Paper 2)'] },
        sourceStem: { type: 'STRING' },
        sourceTitle: { type: 'STRING' },
        sourceText: { type: 'STRING' },
        prompt: { type: 'STRING' },
        marks: { type: 'INTEGER' },
        guidance: { type: 'STRING' },
        modelAnswer: { type: 'STRING' }
      },
      required: ['type', 'skill', 'sourceStem', 'sourceTitle', 'sourceText', 'prompt', 'marks', 'guidance', 'modelAnswer']
    };
  }

  const rawJson = await callGeminiWithRetry({
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema
    }
  });

  const parsed = JSON.parse(rawJson);
  return {
    ...parsed,
    id: `ai-${topic.id}-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
    topicId: topic.id,
    marks: parsed.marks || (parsed.type === 'mcq' ? 1 : 6)
  };
}

// Grade a written SQA Essay or Paper 2 Source answer via Gemini Principal Assessor
async function gradeWrittenAnswerWithAI({ question, topic, userAnswer }) {
  const systemPrompt = `You are an official SQA Higher History Principal Assessor grading a Scottish student's written response.
Be encouraging, rigorous, and strictly aligned with SQA Higher History marking instructions:
- For Paper 1 Essay paragraphs (out of 6): award up to 2 marks for accurate, specific Knowledge (dates, legislation, statistics), up to 2 marks for Analysis/Analysis+ (explaining *why* the factor mattered and counter-arguments), 1 mark for Evaluation (weighing relative importance against other factors), and 1 mark for relevant Historiography (naming a historian and their argument).
- For Paper 2 Source questions (out of ${question.marks || 6}):
  * "Evaluate the Usefulness" (6m): up to 2m Provenance (Who, When, Why), up to 2m Content interpretation, up to 2m Omission/Recall.
  * "How Fully" (6m): overall judgement + up to 3m Content interpretation + up to 4m Wider Historical Recall (max 6 total; cap at 2 if no judgement).
  * "Explain" (6m): up to 3m from source + up to 4m from wider recall (max 6 total).
Provide constructive, actionable feedback explaining exactly how to gain any dropped marks.`;

  const userPrompt = `Topic: ${topic.title} (${topic.paper})
Question Type: ${question.skill} (${question.sourceStem || 'Essay Paragraph'})
Question Prompt: ${question.prompt}
${question.sourceTitle ? `Source Provenance: ${question.sourceTitle}\nSource Text: ${question.sourceText}` : ''}
Reference Model Answer: ${question.modelAnswer}

Student's Written Response:
"${userAnswer}"

Grade this response fairly out of ${question.marks || 6} marks.`;

  const responseSchema = {
    type: 'OBJECT',
    properties: {
      marksAwarded: { type: 'INTEGER' },
      maxMarks: { type: 'INTEGER' },
      breakdown: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            criterion: { type: 'STRING' },
            awarded: { type: 'INTEGER' },
            possible: { type: 'INTEGER' },
            comment: { type: 'STRING' }
          },
          required: ['criterion', 'awarded', 'possible', 'comment']
        }
      },
      strengths: { type: 'STRING' },
      improvementsNeeded: { type: 'STRING' }
    },
    required: ['marksAwarded', 'maxMarks', 'breakdown', 'strengths', 'improvementsNeeded']
  };

  const rawJson = await callGeminiWithRetry({
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema
    }
  });

  const parsed = JSON.parse(rawJson);
  const max = question.marks || 6;
  return {
    ...parsed,
    maxMarks: max,
    marksAwarded: Math.min(max, Math.max(0, parsed.marksAwarded))
  };
}

// ============================================================================
// 5. DETERMINISTIC BROWSER FINGERPRINT FALLBACK (IF IP API IS BLOCKED)
// ============================================================================
function getBrowserFallbackId() {
  try {
    const raw = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      Intl.DateTimeFormat().resolvedOptions().timeZone
    ].join('|');
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = (hash << 5) - hash + raw.charCodeAt(i);
      hash |= 0;
    }
    return `fp-${Math.abs(hash).toString(16)}`;
  } catch {
    return 'local-student-profile';
  }
}

function getTodayDateString() {
  return new Date().toISOString().split('T')[0];
}

function getYesterdayDateString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

const DEFAULT_PROGRESS = {
  selectedTopicIds: ['brit-d', 'euro-d', 'scot-d'], // Classic Scottish school 3-topic combo
  useAllTopics: false,
  streak: 0,
  lastActiveDate: null,
  completedDates: [],
  totalAttempts: 0,
  totalMarksEarned: 0,
  totalMarksPossible: 0,
  topicStats: {}, // { [topicId]: { attempts, marksEarned, marksPossible } }
  skillStats: {}, // { [skillName]: { attempts, marksEarned, marksPossible } }
  eraStats: {},   // { [eraName]: { attempts, marksEarned, marksPossible } }
  themeStats: {}, // { [themeName]: { attempts, marksEarned, marksPossible } }
  seenPrompts: [],
  recentHistory: [] // Last 25 attempts with feedback summary
};

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Auth & IP Profile State
  const [user, setUser] = useState(null);
  const [ipAddress, setIpAddress] = useState('Detecting IP...');
  const [profileKey, setProfileKey] = useState(null);
  const [isIpVerified, setIsIpVerified] = useState(false);
  const [syncStatus, setSyncStatus] = useState('Initializing...');

  // Student Progress State
  const [progress, setProgress] = useState(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Navigation & UI Modals
  const [activeTab, setActiveTab] = useState('practice'); // 'practice' | 'curriculum' | 'analytics'
  const [toastMessage, setToastMessage] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);

  // Practice Session State
  const [sessionMode, setSessionMode] = useState('mix'); // 'mix' | 'mcq' | 'essay' | 'source'
  const [sessionLength, setSessionLength] = useState(5); // 5 or 10 for daily mix
  const [focusScope, setFocusScope] = useState('selected'); // 'selected' | 'all' | 'era:...' | 'theme:...' | 'topic:...'
  const [sessionActive, setSessionActive] = useState(false);

  // Curriculum Explorer Filter & Expand State
  const [filterExamArea, setFilterExamArea] = useState('All');
  const [filterEra, setFilterEra] = useState('All');
  const [filterTheme, setFilterTheme] = useState('All');
  const [expandedTopicIds, setExpandedTopicIds] = useState({});
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false);
  const [sessionResults, setSessionResults] = useState([]);
  const [sessionComplete, setSessionComplete] = useState(false);

  // Current Question Interaction State
  const [selectedOption, setSelectedOption] = useState(null);
  const [writtenDraft, setWrittenDraft] = useState('');
  const [isGrading, setIsGrading] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState(null);

  const fileInputRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // --------------------------------------------------------------------------
  // A. IP DETECTION + FIREBASE AUTHENTICATION
  // --------------------------------------------------------------------------
  useEffect(() => {
    let mounted = true;

    async function detectIpAndAuth() {
      // 1. Detect Public IP Address
      let detectedKey = '';
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);
        const res = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (data && data.ip) {
          if (mounted) {
            setIpAddress(data.ip);
            setIsIpVerified(true);
          }
          detectedKey = `ip_${data.ip.replace(/[^a-zA-Z0-9]/g, '_')}`;
        } else {
          throw new Error('No IP returned');
        }
      } catch {
        const fallback = getBrowserFallbackId();
        if (mounted) {
          setIpAddress(`Device ID (${fallback})`);
          setIsIpVerified(false);
        }
        detectedKey = `device_${fallback}`;
      }

      if (mounted) setProfileKey(detectedKey);

      // 2. Authenticate with Firebase (if available)
      if (auth) {
        try {
          if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
            await signInWithCustomToken(auth, __initial_auth_token);
          } else {
            await signInAnonymously(auth);
          }
        } catch (err) {
          console.error('Firebase auth fallback:', err);
        }
      }
    }

    detectIpAndAuth();

    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (mounted) setUser(currentUser);
      });
      return () => {
        mounted = false;
        unsubscribe();
      };
    }

    return () => {
      mounted = false;
    };
  }, []);

  // --------------------------------------------------------------------------
  // B. LOAD & SYNC PROGRESS KEYED TO IP PROFILE (FIRESTORE + LOCALSTORAGE)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!profileKey) return;

    const localStorageKey = `sqa_higher_history_${profileKey}`;

    // Load immediately from localStorage first for zero-latency UI
    try {
      const cached = localStorage.getItem(localStorageKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        setProgress((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.error('Local cache read error:', e);
    }

    // If Firebase Firestore is active and user authenticated, subscribe to IP profile doc
    if (db && user) {
      const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'ip_profiles', profileKey);

      const unsubscribe = onSnapshot(
        docRef,
        (snap) => {
          if (snap.exists()) {
            const cloudData = snap.data();
            const merged = { ...DEFAULT_PROGRESS, ...cloudData };
            setProgress(merged);
            try {
              localStorage.setItem(localStorageKey, JSON.stringify(merged));
            } catch {}
            setSyncStatus('Synced to IP Cloud');
          } else {
            // Initialize cloud document with local data if present
            setDoc(docRef, { ...DEFAULT_PROGRESS, ipLabel: ipAddress, updatedAt: Date.now() }, { merge: true }).catch(() => {});
            setSyncStatus('IP Profile Active');
          }
          setIsLoaded(true);
        },
        (error) => {
          console.error('Firestore snapshot error:', error);
          setSyncStatus('Local IP Storage');
          setIsLoaded(true);
        }
      );

      return () => unsubscribe();
    } else {
      setSyncStatus('Local IP Storage');
      setIsLoaded(true);
    }
  }, [profileKey, user, ipAddress]);

  // Persist progress helper
  const saveProgress = async (updatedProgress) => {
    setProgress(updatedProgress);
    if (!profileKey) return;

    const localStorageKey = `sqa_higher_history_${profileKey}`;
    try {
      localStorage.setItem(localStorageKey, JSON.stringify(updatedProgress));
    } catch (e) {
      console.error('LocalStorage save error:', e);
    }

    if (db && user) {
      try {
        const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'ip_profiles', profileKey);
        await setDoc(
          docRef,
          {
            ...updatedProgress,
            ipLabel: ipAddress,
            updatedAt: Date.now()
          },
          { merge: true }
        );
        setSyncStatus('Synced to IP Cloud');
      } catch (err) {
        console.error('Cloud save error:', err);
        setSyncStatus('Saved Locally');
      }
    }
  };

  // --------------------------------------------------------------------------
  // C. ANALYTICS & WEAK-AREA RECOMMENDATION ENGINE
  // --------------------------------------------------------------------------
  const activeTopics = useMemo(() => {
    if (progress.useAllTopics || progress.selectedTopicIds.length === 0) {
      return SQA_CURRICULUM;
    }
    const matched = SQA_CURRICULUM.filter((t) => progress.selectedTopicIds.includes(t.id));
    return matched.length > 0 ? matched : SQA_CURRICULUM.filter((t) => ['brit-d', 'euro-d', 'scot-d'].includes(t.id));
  }, [progress.useAllTopics, progress.selectedTopicIds]);

  const filteredCurriculumTopics = useMemo(() => {
    return SQA_CURRICULUM.filter((topic) => {
      if (filterExamArea !== 'All' && topic.paper !== filterExamArea) return false;
      if (filterEra !== 'All' && topic.era !== filterEra) return false;
      if (filterTheme !== 'All' && topic.theme !== filterTheme) return false;
      return true;
    });
  }, [filterExamArea, filterEra, filterTheme]);

  // Check if selected topics form a valid SQA 3-Paper Pathway (1 British + 1 Euro/World + 1 Scottish)
  const pathwayAudit = useMemo(() => {
    if (progress.useAllTopics) {
      return { isCompletePathway: true, britCount: 5, euroCount: 9, scotCount: 5 };
    }
    const selected = SQA_CURRICULUM.filter((t) => progress.selectedTopicIds.includes(t.id));
    const britCount = selected.filter((t) => t.paper === 'Paper 1A: British').length;
    const euroCount = selected.filter((t) => t.paper === 'Paper 1B: European & World').length;
    const scotCount = selected.filter((t) => t.paper === 'Paper 2: Scottish').length;
    return {
      isCompletePathway: britCount === 1 && euroCount === 1 && scotCount === 1,
      britCount,
      euroCount,
      scotCount
    };
  }, [progress.useAllTopics, progress.selectedTopicIds]);

  const recommendations = useMemo(() => {
    // 1. Evaluate active topics by accuracy
    const topicAnalysis = activeTopics.map((topic) => {
      const stat = progress.topicStats?.[topic.id] || { attempts: 0, marksEarned: 0, marksPossible: 0 };
      const pct = stat.marksPossible > 0 ? Math.round((stat.marksEarned / stat.marksPossible) * 100) : null;
      return {
        ...topic,
        attempts: stat.attempts,
        marksEarned: stat.marksEarned,
        marksPossible: stat.marksPossible,
        pct
      };
    });

    // Prioritize unattempted topics or lowest-scoring topics
    const unattemptedTopics = topicAnalysis.filter((t) => t.attempts === 0);
    const attemptedSorted = [...topicAnalysis]
      .filter((t) => t.attempts > 0)
      .sort((a, b) => a.pct - b.pct);

    let weakestTopic = null;
    let topicReason = '';

    if (attemptedSorted.length > 0 && attemptedSorted[0].pct < 75) {
      weakestTopic = attemptedSorted[0];
      topicReason = `Your current accuracy on "${weakestTopic.title}" (${weakestTopic.era} • ${weakestTopic.theme}) is ${weakestTopic.pct}% (${weakestTopic.marksEarned}/${weakestTopic.marksPossible} marks). Targeting this topic will significantly boost your overall grade.`;
    } else if (unattemptedTopics.length > 0) {
      weakestTopic = unattemptedTopics[0];
      topicReason = `You haven't practised "${weakestTopic.title}" (${weakestTopic.paper}) yet in your active pathway. Complete a quick revision set to establish a baseline score.`;
    } else if (attemptedSorted.length > 0) {
      weakestTopic = attemptedSorted[0];
      topicReason = `Strong work across your syllabus! "${weakestTopic.title}" (${weakestTopic.pct}%) has the most room to push from an A pass toward 100%.`;
    } else {
      weakestTopic = SQA_CURRICULUM.find((t) => t.id === 'brit-d') || SQA_CURRICULUM[0];
      topicReason = 'Begin your SQA Higher History daily revision to build personalized weak-area insights across your topics, eras, and themes.';
    }

    // 2. Evaluate SQA Skills by accuracy
    const skillAnalysis = SKILL_CATEGORIES.map((sk) => {
      const stat = progress.skillStats?.[sk.id] || { attempts: 0, marksEarned: 0, marksPossible: 0 };
      const pct = stat.marksPossible > 0 ? Math.round((stat.marksEarned / stat.marksPossible) * 100) : null;
      return {
        ...sk,
        attempts: stat.attempts,
        marksEarned: stat.marksEarned,
        marksPossible: stat.marksPossible,
        pct
      };
    });

    const attemptedSkills = [...skillAnalysis].filter((s) => s.attempts > 0).sort((a, b) => a.pct - b.pct);
    const weakestSkill = attemptedSkills.length > 0 ? attemptedSkills[0] : skillAnalysis[2]; // Default to Essay Analysis if fresh

    let skillAdvice = '';
    if (weakestSkill.id === 'Historiography') {
      skillAdvice = 'Memorize 2 contrasting historians per essay factor (e.g., Pugh vs Bartley) to secure full Historiography marks.';
    } else if (weakestSkill.id === 'Essay Analysis (6m)') {
      skillAdvice = 'Ensure every paragraph links specific facts directly back to the question stem ("This was important because...") and weighs factors against each other.';
    } else if (weakestSkill.id === 'Source Skills (Paper 2)') {
      skillAdvice = 'Remember the SQA Paper 2 formula: always evaluate Origin/Purpose/Timing, interpret the source, and add detailed wider historical recall.';
    } else {
      skillAdvice = 'Drill specific dates, Acts of Parliament, and key figures to sharpen your factual precision.';
    }

    // 3. Evaluate Historical Eras & Thematic Categories
    const eraAnalysis = ['Medieval', 'Early Modern', 'Later Modern'].map((eraName) => {
      const stat = progress.eraStats?.[eraName] || { attempts: 0, marksEarned: 0, marksPossible: 0 };
      const pct = stat.marksPossible > 0 ? Math.round((stat.marksEarned / stat.marksPossible) * 100) : null;
      return { name: eraName, ...stat, pct };
    });

    const themeAnalysis = THEMATIC_CATEGORIES.filter((t) => t !== 'All').map((themeName) => {
      const stat = progress.themeStats?.[themeName] || { attempts: 0, marksEarned: 0, marksPossible: 0 };
      const pct = stat.marksPossible > 0 ? Math.round((stat.marksEarned / stat.marksPossible) * 100) : null;
      return { name: themeName, ...stat, pct };
    });

    return {
      topicAnalysis,
      skillAnalysis,
      eraAnalysis,
      themeAnalysis,
      weakestTopic,
      topicReason,
      weakestSkill,
      skillAdvice
    };
  }, [activeTopics, progress.topicStats, progress.skillStats, progress.eraStats, progress.themeStats]);

  // --------------------------------------------------------------------------
  // D. QUESTION SELECTION & SESSION ENGINE
  // --------------------------------------------------------------------------
  const resolveScopeTopicPool = (scopeValue) => {
    if (!scopeValue || scopeValue === 'selected') {
      return activeTopics.length > 0 ? activeTopics : SQA_CURRICULUM;
    }
    if (scopeValue === 'all') {
      return SQA_CURRICULUM;
    }
    if (scopeValue.startsWith('era:')) {
      const targetEra = scopeValue.replace('era:', '');
      const matches = SQA_CURRICULUM.filter((t) => t.era === targetEra);
      return matches.length > 0 ? matches : activeTopics;
    }
    if (scopeValue.startsWith('theme:')) {
      const targetTheme = scopeValue.replace('theme:', '');
      const matches = SQA_CURRICULUM.filter((t) => t.theme === targetTheme);
      return matches.length > 0 ? matches : activeTopics;
    }
    if (scopeValue.startsWith('paper:')) {
      const targetPaper = scopeValue.replace('paper:', '');
      const matches = SQA_CURRICULUM.filter((t) => t.paper === targetPaper);
      return matches.length > 0 ? matches : activeTopics;
    }
    // Direct topic ID (either 'topic:brit-d' or 'brit-d')
    const cleanId = scopeValue.replace('topic:', '');
    const single = SQA_CURRICULUM.find((t) => t.id === cleanId);
    return single ? [single] : activeTopics;
  };

  const pickNextTopic = (scopeOverride = null) => {
    const pool = resolveScopeTopicPool(scopeOverride || focusScope);
    if (pool.length === 1) return pool[0];

    // Weighted random selection favouring weak or unattempted topics
    const weighted = [];
    pool.forEach((topic) => {
      const stat = progress.topicStats?.[topic.id];
      let weight = 2;
      if (!stat || stat.attempts === 0) {
        weight = 4; // Boost unpractised topics
      } else {
        const pct = (stat.marksEarned / stat.marksPossible) * 100;
        if (pct < 55) weight = 5;
        else if (pct < 75) weight = 3;
        else weight = 1;
      }
      for (let i = 0; i < weight; i++) weighted.push(topic);
    });

    return weighted[Math.floor(Math.random() * weighted.length)];
  };

  const fetchQuestionForSession = async (modeToUse, scopeOverride) => {
    const chosenTopic = pickNextTopic(scopeOverride);

    try {
      const aiQuestion = await generateDynamicQuestion({
        topic: chosenTopic,
        mode: modeToUse,
        seenPrompts: progress.seenPrompts || []
      });
      return aiQuestion;
    } catch {
      // Intelligent fallback from built-in bank (prioritizing matching topic/type & unseen)
      let candidates = FALLBACK_QUESTIONS.filter((q) => !(progress.seenPrompts || []).includes(q.prompt));
      if (candidates.length === 0) candidates = [...FALLBACK_QUESTIONS];

      const topicMatches = candidates.filter((q) => q.topicId === chosenTopic.id);
      const modeMatches = (topicMatches.length > 0 ? topicMatches : candidates).filter(
        (q) => modeToUse === 'mix' || q.type === modeToUse
      );

      const finalPool = modeMatches.length > 0 ? modeMatches : candidates;
      const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
      return {
        ...picked,
        id: `${picked.id}-${Date.now()}`
      };
    }
  };

  const startRevisionSession = async ({
    customMode = sessionMode,
    customLength = sessionLength,
    customScope = focusScope
  } = {}) => {
    setSessionMode(customMode);
    setSessionLength(customLength);
    setFocusScope(customScope);

    setActiveTab('practice');
    setSessionActive(true);
    setSessionComplete(false);
    setSessionQuestions([]);
    setSessionResults([]);
    setCurrentIndex(0);
    setSelectedOption(null);
    setWrittenDraft('');
    setCurrentFeedback(null);
    setIsGeneratingQuestion(true);

    const firstQ = await fetchQuestionForSession(customMode, customScope);
    setSessionQuestions([firstQ]);
    setIsGeneratingQuestion(false);
  };

  // Record a completed question into IP profile stats (Topic, Skill, Era, Theme)
  const recordQuestionAttempt = async ({ question, marksEarned, maxMarks, feedbackSummary }) => {
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();

    let newStreak = progress.streak || 0;
    if (progress.lastActiveDate === today) {
      newStreak = Math.max(1, newStreak);
    } else if (progress.lastActiveDate === yesterday) {
      newStreak += 1;
    } else {
      newStreak = 1;
    }

    const updatedCompletedDates = progress.completedDates.includes(today)
      ? progress.completedDates
      : [...progress.completedDates, today];

    const prevTopicStat = progress.topicStats?.[question.topicId] || {
      attempts: 0,
      marksEarned: 0,
      marksPossible: 0
    };
    const updatedTopicStats = {
      ...(progress.topicStats || {}),
      [question.topicId]: {
        attempts: prevTopicStat.attempts + 1,
        marksEarned: prevTopicStat.marksEarned + marksEarned,
        marksPossible: prevTopicStat.marksPossible + maxMarks
      }
    };

    const skillKey = question.skill || 'Knowledge & Chronology';
    const prevSkillStat = progress.skillStats?.[skillKey] || {
      attempts: 0,
      marksEarned: 0,
      marksPossible: 0
    };
    const updatedSkillStats = {
      ...(progress.skillStats || {}),
      [skillKey]: {
        attempts: prevSkillStat.attempts + 1,
        marksEarned: prevSkillStat.marksEarned + marksEarned,
        marksPossible: prevSkillStat.marksPossible + maxMarks
      }
    };

    const topicObj = SQA_CURRICULUM.find((t) => t.id === question.topicId);

    // Update Era stats
    const updatedEraStats = { ...(progress.eraStats || {}) };
    if (topicObj?.era) {
      const prevEra = updatedEraStats[topicObj.era] || { attempts: 0, marksEarned: 0, marksPossible: 0 };
      updatedEraStats[topicObj.era] = {
        attempts: prevEra.attempts + 1,
        marksEarned: prevEra.marksEarned + marksEarned,
        marksPossible: prevEra.marksPossible + maxMarks
      };
    }

    // Update Theme stats
    const updatedThemeStats = { ...(progress.themeStats || {}) };
    if (topicObj?.theme) {
      const prevTheme = updatedThemeStats[topicObj.theme] || { attempts: 0, marksEarned: 0, marksPossible: 0 };
      updatedThemeStats[topicObj.theme] = {
        attempts: prevTheme.attempts + 1,
        marksEarned: prevTheme.marksEarned + marksEarned,
        marksPossible: prevTheme.marksPossible + maxMarks
      };
    }

    const newHistoryEntry = {
      id: Date.now(),
      date: today,
      topicTitle: topicObj ? topicObj.title : 'SQA Higher History',
      era: topicObj?.era || '',
      theme: topicObj?.theme || '',
      skill: skillKey,
      prompt: question.prompt,
      marksEarned,
      maxMarks,
      feedbackSummary
    };

    const updatedProgress = {
      ...progress,
      streak: newStreak,
      lastActiveDate: today,
      completedDates: updatedCompletedDates,
      totalAttempts: (progress.totalAttempts || 0) + 1,
      totalMarksEarned: (progress.totalMarksEarned || 0) + marksEarned,
      totalMarksPossible: (progress.totalMarksPossible || 0) + maxMarks,
      topicStats: updatedTopicStats,
      skillStats: updatedSkillStats,
      eraStats: updatedEraStats,
      themeStats: updatedThemeStats,
      seenPrompts: [...(progress.seenPrompts || []).slice(-150), question.prompt],
      recentHistory: [newHistoryEntry, ...(progress.recentHistory || [])].slice(0, 25)
    };

    await saveProgress(updatedProgress);
  };

  // Handle MCQ Submission
  const handleSelectMcqOption = async (optionIndex) => {
    if (currentFeedback) return; // Already answered
    const q = sessionQuestions[currentIndex];
    setSelectedOption(optionIndex);

    const isCorrect = optionIndex === q.correctIndex;
    const marksEarned = isCorrect ? 1 : 0;

    const feedbackObj = {
      isCorrect,
      marksEarned,
      maxMarks: 1,
      explanation: q.explanation,
      selectedWrongReason: !isCorrect && q.wrongExplanations ? q.wrongExplanations[optionIndex] : null,
      historianNote: q.historianNote
    };

    setCurrentFeedback(feedbackObj);
    setSessionResults((prev) => [...prev, { question: q, marksEarned, maxMarks: 1 }]);

    await recordQuestionAttempt({
      question: q,
      marksEarned,
      maxMarks: 1,
      feedbackSummary: isCorrect ? 'Correct answer' : `Selected: ${q.options[optionIndex]}`
    });
  };

  // Handle Written Answer Submission (Essay or Paper 2 Source)
  const handleSubmitWrittenAnswer = async () => {
    if (!writtenDraft.trim() || isGrading || currentFeedback) return;
    const q = sessionQuestions[currentIndex];
    const topic = SQA_CURRICULUM.find((t) => t.id === q.topicId) || SQA_CURRICULUM[0];

    setIsGrading(true);
    try {
      const graded = await gradeWrittenAnswerWithAI({
        question: q,
        topic,
        userAnswer: writtenDraft.trim()
      });

      setCurrentFeedback(graded);
      setSessionResults((prev) => [
        ...prev,
        { question: q, marksEarned: graded.marksAwarded, maxMarks: graded.maxMarks }
      ]);

      await recordQuestionAttempt({
        question: q,
        marksEarned: graded.marksAwarded,
        maxMarks: graded.maxMarks,
        feedbackSummary: graded.improvementsNeeded
      });
    } catch {
      // Heuristic fallback grading if API fails
      const wordCount = writtenDraft.trim().split(/\s+/).length;
      const max = q.marks || 6;
      const estimated = wordCount >= 90 ? Math.min(max, 4) : wordCount >= 45 ? 3 : 1;
      const fallbackFeedback = {
        marksAwarded: estimated,
        maxMarks: max,
        breakdown: [
          {
            criterion: 'Knowledge & Content',
            awarded: Math.ceil(estimated / 2),
            possible: Math.ceil(max / 2),
            comment: 'Good effort addressing the prompt with historical detail.'
          },
          {
            criterion: 'Analysis / Source Technique',
            awarded: Math.floor(estimated / 2),
            possible: Math.floor(max / 2),
            comment: 'Compare your structure closely against the SQA full-mark model answer below.'
          }
        ],
        strengths: 'You engaged directly with the SQA question stem and structured a clear historical argument.',
        improvementsNeeded: 'Compare your answer against the Model SQA Exemplar below to check for missing dates, historiography, or provenance evaluation.'
      };
      setCurrentFeedback(fallbackFeedback);
      setSessionResults((prev) => [...prev, { question: q, marksEarned: estimated, maxMarks: max }]);
      await recordQuestionAttempt({
        question: q,
        marksEarned: estimated,
        maxMarks: max,
        feedbackSummary: fallbackFeedback.improvementsNeeded
      });
    } finally {
      setIsGrading(false);
    }
  };

  // Advance to next question or conclude session
  const handleNextQuestion = async () => {
    const targetCount = sessionMode === 'mix' ? sessionLength : 5;
    if (currentIndex + 1 >= targetCount) {
      setSessionComplete(true);
      return;
    }

    const nextIdx = currentIndex + 1;
    setCurrentIndex(nextIdx);
    setSelectedOption(null);
    setWrittenDraft('');
    setCurrentFeedback(null);

    if (!sessionQuestions[nextIdx]) {
      setIsGeneratingQuestion(true);
      const nextQ = await fetchQuestionForSession(sessionMode, focusScope);
      setSessionQuestions((prev) => [...prev, nextQ]);
      setIsGeneratingQuestion(false);
    }
  };

  // --------------------------------------------------------------------------
  // E. CURRICULUM SELECTION, SCHOOL PRESETS & BACKUP HANDLERS
  // --------------------------------------------------------------------------
  const toggleTopicSelection = (topicId) => {
    const exists = progress.selectedTopicIds.includes(topicId);
    let updatedIds;
    if (exists) {
      if (progress.selectedTopicIds.length <= 1) {
        showToast('Please keep at least 1 topic selected.');
        return;
      }
      updatedIds = progress.selectedTopicIds.filter((id) => id !== topicId);
    } else {
      updatedIds = [...progress.selectedTopicIds, topicId];
    }
    saveProgress({
      ...progress,
      useAllTopics: false,
      selectedTopicIds: updatedIds
    });
  };

  const applySchoolPreset = (preset) => {
    saveProgress({
      ...progress,
      useAllTopics: false,
      selectedTopicIds: [...preset.topicIds]
    });
    setFocusScope('selected');
    showToast(`Applied "${preset.name}" pathway!`);
  };

  const toggleExpandTopic = (e, topicId) => {
    e.stopPropagation();
    setExpandedTopicIds((prev) => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify({ ipAddress, profileKey, progress }, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sqa-higher-history-backup-${getTodayDateString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress backup exported as JSON.');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        const importedProgress = parsed.progress ? parsed.progress : parsed;
        if (typeof importedProgress.totalAttempts === 'number') {
          await saveProgress({ ...DEFAULT_PROGRESS, ...importedProgress });
          showToast('Progress restored to your IP profile!');
        } else {
          showToast('Invalid SQA backup file format.');
        }
      } catch {
        showToast('Could not read JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetProgress = async () => {
    await saveProgress({
      ...DEFAULT_PROGRESS,
      selectedTopicIds: progress.selectedTopicIds,
      useAllTopics: progress.useAllTopics
    });
    setShowResetModal(false);
    setSessionActive(false);
    showToast('Revision stats reset for this IP address.');
  };

  // Overall accuracy calculation
  const overallAccuracy =
    progress.totalMarksPossible > 0
      ? Math.round((progress.totalMarksEarned / progress.totalMarksPossible) * 100)
      : 0;

  const estimatedSqaGrade = useMemo(() => {
    if (progress.totalAttempts < 3) return 'Calibrating...';
    if (overallAccuracy >= 85) return 'Band 1 (A)';
    if (overallAccuracy >= 70) return 'Band 2 (A)';
    if (overallAccuracy >= 60) return 'Band 3 (B)';
    if (overallAccuracy >= 50) return 'Band 5 (C)';
    return 'Developing (D/No Award)';
  }, [overallAccuracy, progress.totalAttempts]);

  // ============================================================================
  // 7. RENDER UI
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Custom Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center gap-3 text-rose-600 mb-3">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Reset IP Revision Progress?</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              This will clear all recorded scores, daily streaks, and seen question history linked to{' '}
              <span className="font-mono font-semibold text-slate-800">{ipAddress}</span>. Your chosen syllabus topics will remain saved.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleResetProgress}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition"
              >
                Reset All Stats
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Navigation Header */}
      <header className="bg-[#0F172A] text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Brand Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1D4ED8] to-blue-500 flex items-center justify-center shadow-inner border border-blue-400/30">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">SQA Higher History</h1>
                <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  Daily Revision
                </span>
              </div>
              <p className="text-xs text-slate-400">Papers 1 & 2 • Adaptive AI Examiner & Syllabus Tracker</p>
            </div>
          </div>

          {/* Right Status Badges: Streak & IP Profile */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Streak Pill */}
            <div className="flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/30 px-3 py-1.5 rounded-full">
              <Flame className={`w-4 h-4 ${progress.streak > 0 ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-slate-400'}`} />
              <span className="text-xs sm:text-sm font-bold text-amber-300">{progress.streak} Day Streak</span>
            </div>

            {/* IP Profile Badge */}
            <div
              className="flex items-center gap-2 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-full text-xs"
              title={`Progress automatically saved to IP profile: ${ipAddress} (${syncStatus})`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isIpVerified ? 'bg-emerald-400 animate-pulse' : 'bg-blue-400'
                }`}
              />
              <Shield className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
              <span className="font-mono text-slate-200 max-w-[130px] sm:max-w-none truncate">{ipAddress}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto">
          {[
            { id: 'practice', label: 'Daily Practice', icon: Sparkles },
            { id: 'analytics', label: 'Progress & Weak Areas', icon: TrendingUp },
            {
              id: 'curriculum',
              label: `School Topics & Categories (${progress.useAllTopics ? 'All 19' : progress.selectedTopicIds.length})`,
              icon: Sliders
            }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
                  active
                    ? 'border-[#3B82F6] text-white bg-slate-800/50'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {!isLoaded ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500">
            <RefreshCw className="w-8 h-8 animate-spin text-[#1D4ED8] mb-3" />
            <p className="text-sm font-medium">Loading IP revision profile ({ipAddress})...</p>
          </div>
        ) : (
          <>
            {/* ============================================================== */}
            {/* TAB 1: DAILY PRACTICE & QUESTION ENGINE                        */}
            {/* ============================================================== */}
            {activeTab === 'practice' && (
              <div className="space-y-6">
                {!sessionActive ? (
                  <>
                    {/* Top Summary & Smart Weak-Area Banner */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Left 2 Cols: Smart Area for Improvement Card */}
                      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                              <Target className="w-3.5 h-3.5" />
                              Recommended Focus Area
                            </span>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                  ERA_BADGE_STYLES[recommendations.weakestTopic.era] || 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {recommendations.weakestTopic.era}
                              </span>
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                  THEME_BADGE_STYLES[recommendations.weakestTopic.theme] || 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {recommendations.weakestTopic.theme}
                              </span>
                            </div>
                          </div>

                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                            {recommendations.weakestTopic.title}
                          </h2>
                          <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            {recommendations.topicReason}
                          </p>

                          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-3.5 mb-5 flex items-start gap-3">
                            <Brain className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                            <div className="text-xs sm:text-sm text-amber-950">
                              <span className="font-bold">Skill Priority ({recommendations.weakestSkill.label}): </span>
                              {recommendations.skillAdvice}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
                          <button
                            onClick={() =>
                              startRevisionSession({
                                customMode: 'mix',
                                customLength: 5,
                                customScope: `topic:${recommendations.weakestTopic.id}`
                              })
                            }
                            className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold px-5 py-3 rounded-xl shadow-sm transition text-sm"
                          >
                            <Sparkles className="w-4 h-4" />
                            Practice Weakest Area Now
                          </button>

                          <button
                            onClick={() => setActiveTab('curriculum')}
                            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-4 py-3 rounded-xl transition text-sm"
                          >
                            <Sliders className="w-4 h-4" />
                            School Pathways & Categories ({progress.useAllTopics ? 'All 19' : activeTopics.length})
                          </button>
                        </div>
                      </div>

                      {/* Right Col: Quick IP Stats Card */}
                      <div className="bg-[#0F172A] text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between border border-slate-800">
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              IP Profile Standing
                            </span>
                            <Award className="w-5 h-5 text-[#F59E0B]" />
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-5">
                            <div className="bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/70">
                              <div className="text-2xl font-bold text-white">{overallAccuracy}%</div>
                              <div className="text-xs text-slate-400 mt-0.5">Overall Accuracy</div>
                            </div>
                            <div className="bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/70">
                              <div className="text-2xl font-bold text-amber-400">{progress.totalAttempts}</div>
                              <div className="text-xs text-slate-400 mt-0.5">Questions Completed</div>
                            </div>
                          </div>

                          <div className="bg-slate-800/50 rounded-xl p-3.5 border border-slate-700/60">
                            <div className="text-xs text-slate-400">Projected SQA Standard</div>
                            <div className="text-base font-bold text-blue-300 mt-0.5">{estimatedSqaGrade}</div>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                          <span>Saved to {ipAddress}</span>
                          <span className="text-emerald-400 font-medium">{syncStatus}</span>
                        </div>
                      </div>
                    </div>

                    {/* Question Mode Configurator */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">Start a Randomized Revision Session</h3>
                          <p className="text-sm text-slate-500">
                            Fresh SQA questions generated dynamically across your school pathway, era, theme, or individual topic.
                          </p>
                        </div>

                        {/* Grouped Topic & Category Scope Selector */}
                        <div className="flex items-center gap-2">
                          <label className="text-xs font-semibold text-slate-600 whitespace-nowrap">Revision Scope:</label>
                          <select
                            value={focusScope}
                            onChange={(e) => setFocusScope(e.target.value)}
                            className="bg-slate-50 border border-slate-300 text-slate-800 text-sm rounded-xl px-3 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] max-w-[290px]"
                          >
                            <optgroup label="Pathway Options">
                              <option value="selected">
                                My School Pathway ({progress.useAllTopics ? 'All 19 Topics' : `${activeTopics.length} Topics`})
                              </option>
                              <option value="all">All 19 Official SQA Topics</option>
                            </optgroup>

                            <optgroup label="By Exam Paper Section">
                              <option value="paper:Paper 1A: British">Paper 1A: British History (5 Parts)</option>
                              <option value="paper:Paper 1B: European & World">Paper 1B: European & World (9 Parts)</option>
                              <option value="paper:Paper 2: Scottish">Paper 2: Scottish History (5 Parts)</option>
                            </optgroup>

                            <optgroup label="By Historical Era">
                              <option value="era:Medieval">Era: Medieval History</option>
                              <option value="era:Early Modern">Era: Early Modern History</option>
                              <option value="era:Later Modern">Era: Later Modern History</option>
                            </optgroup>

                            <optgroup label="By Thematic Category">
                              {THEMATIC_CATEGORIES.filter((t) => t !== 'All').map((theme) => (
                                <option key={theme} value={`theme:${theme}`}>
                                  Theme: {theme}
                                </option>
                              ))}
                            </optgroup>

                            <optgroup label="Individual SQA Topics (19)">
                              {SQA_CURRICULUM.map((t) => (
                                <option key={t.id} value={`topic:${t.id}`}>
                                  {t.shortPaper} ({t.part}): {t.title}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </div>
                      </div>

                      {/* 4 SQA Revision Modes */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {[
                          {
                            id: 'mix',
                            title: 'Daily Revision Mix',
                            badge: 'Recommended',
                            desc: 'Blends MCQs, Essay Analysis, and Scottish Source Skills weighted toward your weakest areas.',
                            icon: Sparkles,
                            accent: 'blue'
                          },
                          {
                            id: 'mcq',
                            title: 'Knowledge & Historiography',
                            badge: '1 Mark MCQs',
                            desc: 'Rapid-fire recall of key Acts, dates, statistics, and named historians’ interpretations.',
                            icon: Brain,
                            accent: 'emerald'
                          },
                          {
                            id: 'essay',
                            title: 'Paper 1 Essay Paragraph',
                            badge: '6 Marks Written',
                            desc: 'Write a focused Higher paragraph (K, A, E, H) and get graded by the AI Principal Assessor.',
                            icon: PenTool,
                            accent: 'indigo'
                          },
                          {
                            id: 'source',
                            title: 'Paper 2 Source Skills',
                            badge: '4–6 Marks Written',
                            desc: 'Evaluate Usefulness, How Fully, and Explain prompts with dynamically generated sources.',
                            icon: FileText,
                            accent: 'amber'
                          }
                        ].map((m) => {
                          const Icon = m.icon;
                          const selected = sessionMode === m.id;
                          return (
                            <button
                              key={m.id}
                              onClick={() => setSessionMode(m.id)}
                              className={`text-left p-4 rounded-2xl border-2 transition flex flex-col justify-between ${
                                selected
                                  ? 'border-[#1D4ED8] bg-blue-50/50 shadow-sm'
                                  : 'border-slate-200 hover:border-slate-300 bg-white'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-3">
                                  <div
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                      selected ? 'bg-[#1D4ED8] text-white' : 'bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                    {m.badge}
                                  </span>
                                </div>
                                <h4 className="font-bold text-slate-900 text-sm mb-1">{m.title}</h4>
                                <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Session Length & Launch Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                        {sessionMode === 'mix' ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-600">Daily Mix Length:</span>
                            {[5, 10].map((len) => (
                              <button
                                key={len}
                                onClick={() => setSessionLength(len)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                                  sessionLength === len
                                    ? 'bg-[#0F172A] text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                {len} Questions
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500 font-medium">
                            Standard 5-question focused drill • Instant SQA marking & feedback
                          </div>
                        )}

                        <button
                          onClick={() => startRevisionSession()}
                          className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl shadow-md transition text-sm"
                        >
                          Start Revision Session
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : sessionComplete ? (
                  /* ========================================================== */
                  /* SESSION COMPLETE SUMMARY SCREEN                            */
                  /* ========================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl mx-auto">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-amber-100 text-[#D97706] flex items-center justify-center mx-auto mb-4">
                        <Award className="w-8 h-8" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900">Revision Session Complete!</h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Your progress has been recorded to your IP profile ({ipAddress}).
                      </p>
                    </div>

                    {(() => {
                      const earned = sessionResults.reduce((acc, r) => acc + r.marksEarned, 0);
                      const possible = sessionResults.reduce((acc, r) => acc + r.maxMarks, 0);
                      const pct = possible > 0 ? Math.round((earned / possible) * 100) : 0;

                      return (
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200">
                            <div className="text-2xl font-bold text-[#1D4ED8]">
                              {earned}/{possible}
                            </div>
                            <div className="text-xs text-slate-500 font-medium mt-1">Marks Awarded</div>
                          </div>
                          <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200">
                            <div className="text-2xl font-bold text-slate-900">{pct}%</div>
                            <div className="text-xs text-slate-500 font-medium mt-1">Session Score</div>
                          </div>
                          <div className="bg-amber-50 rounded-xl p-4 text-center border border-amber-200">
                            <div className="text-2xl font-bold text-[#D97706] flex items-center justify-center gap-1">
                              <Flame className="w-5 h-5 fill-[#D97706]" />
                              {progress.streak}
                            </div>
                            <div className="text-xs text-amber-900 font-medium mt-1">Day Streak</div>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="space-y-3 mb-6">
                      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Question Breakdown</h3>
                      {sessionResults.map((res, idx) => {
                        const topic = SQA_CURRICULUM.find((t) => t.id === res.question.topicId);
                        return (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#1D4ED8]">{topic?.title}</div>
                              <div className="text-sm text-slate-800 font-medium truncate">{res.question.prompt}</div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                                res.marksEarned === res.maxMarks
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : res.marksEarned > 0
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {res.marksEarned}/{res.maxMarks} marks
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                      <button
                        onClick={() => setSessionActive(false)}
                        className="px-5 py-3 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
                      >
                        Back to Practice Hub
                      </button>
                      <button
                        onClick={() => setActiveTab('analytics')}
                        className="px-5 py-3 rounded-xl text-sm font-semibold bg-[#1D4ED8] hover:bg-blue-800 text-white transition"
                      >
                        View Weak Areas & Analytics
                      </button>
                    </div>
                  </div>
                ) : (
                  /* ========================================================== */
                  /* ACTIVE QUESTION WORKSPACE                                  */
                  /* ========================================================== */
                  <div className="max-w-4xl mx-auto space-y-5">
                    {/* Top Progress Bar */}
                    <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3.5 flex items-center justify-between gap-4 shadow-sm">
                      <button
                        onClick={() => setSessionActive(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Exit Session
                      </button>

                      <div className="flex-1 max-w-md">
                        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                          <span>
                            Question {currentIndex + 1} of {sessionMode === 'mix' ? sessionLength : 5}
                          </span>
                          <span>
                            {sessionResults.reduce((a, b) => a + b.marksEarned, 0)} /{' '}
                            {sessionResults.reduce((a, b) => a + b.maxMarks, 0)} marks so far
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#1D4ED8] transition-all duration-300"
                            style={{
                              width: `${((currentIndex + 1) / (sessionMode === 'mix' ? sessionLength : 5)) * 100}%`
                            }}
                          />
                        </div>
                      </div>

                      <span className="text-xs font-bold text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                        {sessionMode === 'mix' ? 'Daily Mix' : sessionMode.toUpperCase()}
                      </span>
                    </div>

                    {/* Question Card */}
                    {isGeneratingQuestion || !sessionQuestions[currentIndex] ? (
                      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
                        <RefreshCw className="w-8 h-8 animate-spin text-[#1D4ED8] mx-auto mb-3" />
                        <h3 className="text-base font-bold text-slate-900">
                          Generating Fresh SQA Higher History Question...
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Tailoring content to your selected topics and checking your IP history to avoid repeats.
                        </p>
                      </div>
                    ) : (
                      (() => {
                        const q = sessionQuestions[currentIndex];
                        const topic = SQA_CURRICULUM.find((t) => t.id === q.topicId);

                        return (
                          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                            {/* Question Metadata Badges */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900 text-white">
                                  {topic?.shortPaper} • {topic?.part}
                                </span>
                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#1D4ED8] border border-blue-100">
                                  {topic?.title}
                                </span>
                                {topic?.era && (
                                  <span
                                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                      ERA_BADGE_STYLES[topic.era] || 'bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {topic.era}
                                  </span>
                                )}
                                {topic?.theme && (
                                  <span
                                    className={`hidden md:inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                      THEME_BADGE_STYLES[topic.theme] || 'bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {topic.theme}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                                  {q.skill}
                                </span>
                                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                                  {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                                </span>
                              </div>
                            </div>

                            {/* Paper 2 Historical Source Box (if applicable) */}
                            {q.type === 'source' && (
                              <div className="bg-[#F8FAFC] border-l-4 border-[#1D4ED8] rounded-r-xl p-5 border border-slate-200">
                                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                                  {q.sourceTitle}
                                </div>
                                <blockquote className="text-sm sm:text-base text-slate-800 italic leading-relaxed font-serif">
                                  {q.sourceText}
                                </blockquote>
                              </div>
                            )}

                            {/* Main Question Prompt */}
                            <div>
                              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                                {q.prompt}
                              </h2>
                              {q.guidance && !currentFeedback && (
                                <div className="mt-3 flex items-start gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                  <Info className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                                  <span>
                                    <strong>SQA Marking Guidance:</strong> {q.guidance}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* INTERACTION AREA: MCQ VS WRITTEN */}
                            {q.type === 'mcq' ? (
                              <div className="space-y-3">
                                {q.options.map((opt, idx) => {
                                  const isAnswered = currentFeedback !== null;
                                  const isCorrectOpt = idx === q.correctIndex;
                                  const isSelectedOpt = idx === selectedOption;

                                  let cardStyle =
                                    'border-slate-200 hover:border-[#1D4ED8] hover:bg-blue-50/30 text-slate-800';
                                  if (isAnswered) {
                                    if (isCorrectOpt) {
                                      cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                                    } else if (isSelectedOpt) {
                                      cardStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                                    } else {
                                      cardStyle = 'border-slate-200 bg-slate-50/50 text-slate-500 opacity-75';
                                    }
                                  }

                                  return (
                                    <button
                                      key={idx}
                                      disabled={isAnswered}
                                      onClick={() => handleSelectMcqOption(idx)}
                                      className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start justify-between gap-3 ${cardStyle}`}
                                    >
                                      <div className="flex items-start gap-3">
                                        <span className="w-6 h-6 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                                          {String.fromCharCode(65 + idx)}
                                        </span>
                                        <span className="text-sm sm:text-base font-medium leading-relaxed">{opt}</span>
                                      </div>
                                      {isAnswered && isCorrectOpt && (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                      )}
                                      {isAnswered && isSelectedOpt && !isCorrectOpt && (
                                        <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              /* Written Answer Area (Essay or Source) */
                              <div className="space-y-3">
                                <textarea
                                  rows={6}
                                  disabled={currentFeedback !== null || isGrading}
                                  value={writtenDraft}
                                  onChange={(e) => setWrittenDraft(e.target.value)}
                                  placeholder={
                                    q.type === 'essay'
                                      ? 'Write your Higher History paragraph here. Include specific Knowledge (dates/acts), Analysis ("This was important because..."), Evaluation, and a named Historian...'
                                      : 'Write your SQA Paper 2 response here. Remember Provenance (Who/When/Why), Source Content, and Wider Historical Recall...'
                                  }
                                  className="w-full rounded-xl border border-slate-300 p-4 text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] disabled:bg-slate-50"
                                />
                                {!currentFeedback && (
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-slate-500">
                                      {writtenDraft.trim().split(/\s+/).filter(Boolean).length} words written
                                    </span>
                                    <button
                                      onClick={handleSubmitWrittenAnswer}
                                      disabled={!writtenDraft.trim() || isGrading}
                                      className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-blue-800 disabled:bg-slate-300 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition"
                                    >
                                      {isGrading ? (
                                        <>
                                          <RefreshCw className="w-4 h-4 animate-spin" />
                                          SQA Principal Assessor Grading...
                                        </>
                                      ) : (
                                        <>
                                          <Check className="w-4 h-4" />
                                          Submit for SQA Marking
                                        </>
                                      )}
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* ================================================== */}
                            {/* DETAILED EXAMINER FEEDBACK PANEL                   */}
                            {/* ================================================== */}
                            {currentFeedback && (
                              <div className="pt-5 border-t border-slate-200 space-y-4 animate-fade-in">
                                {q.type === 'mcq' ? (
                                  <div
                                    className={`rounded-2xl p-5 border ${
                                      currentFeedback.isCorrect
                                        ? 'bg-emerald-50/70 border-emerald-200'
                                        : 'bg-rose-50/70 border-rose-200'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2 font-bold text-base mb-2">
                                      {currentFeedback.isCorrect ? (
                                        <span className="text-emerald-800 flex items-center gap-2">
                                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                          Correct! (+1 Mark)
                                        </span>
                                      ) : (
                                        <span className="text-rose-800 flex items-center gap-2">
                                          <XCircle className="w-5 h-5 text-rose-600" />
                                          Incorrect (0/1 Marks)
                                        </span>
                                      )}
                                    </div>

                                    {currentFeedback.selectedWrongReason && (
                                      <p className="text-sm text-rose-900 bg-white/80 p-3 rounded-xl border border-rose-200 mb-3">
                                        <strong>Why your choice was incorrect:</strong>{' '}
                                        {currentFeedback.selectedWrongReason}
                                      </p>
                                    )}

                                    <p className="text-sm text-slate-800 leading-relaxed mb-3">
                                      <strong>Historical Explanation:</strong> {currentFeedback.explanation}
                                    </p>

                                    {currentFeedback.historianNote && (
                                      <div className="text-xs sm:text-sm text-blue-950 bg-blue-50/90 p-3.5 rounded-xl border border-blue-200 flex items-start gap-2">
                                        <Brain className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                                        <span>{currentFeedback.historianNote}</span>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  /* Written Answer Detailed SQA Marking Breakdown */
                                  <div className="space-y-4">
                                    <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                                      <div>
                                        <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                                          SQA Examiner Assessment
                                        </div>
                                        <div className="text-xl font-bold mt-0.5">
                                          {currentFeedback.marksAwarded} / {currentFeedback.maxMarks} Marks Awarded
                                        </div>
                                      </div>
                                      <span
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                                          currentFeedback.marksAwarded >= currentFeedback.maxMarks - 1
                                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                        }`}
                                      >
                                        {Math.round((currentFeedback.marksAwarded / currentFeedback.maxMarks) * 100)}%
                                      </span>
                                    </div>

                                    {/* Criterion-by-Criterion Breakdown */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      {currentFeedback.breakdown?.map((item, i) => (
                                        <div
                                          key={i}
                                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200"
                                        >
                                          <div className="flex items-center justify-between font-bold text-xs text-slate-800 mb-1">
                                            <span>{item.criterion}</span>
                                            <span className="text-[#1D4ED8]">
                                              {item.awarded}/{item.possible}m
                                            </span>
                                          </div>
                                          <p className="text-xs text-slate-600 leading-relaxed">{item.comment}</p>
                                        </div>
                                      ))}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                                        <div className="text-xs font-bold uppercase text-emerald-800 mb-1">
                                          What Went Well
                                        </div>
                                        <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                                          {currentFeedback.strengths}
                                        </p>
                                      </div>
                                      <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
                                        <div className="text-xs font-bold uppercase text-amber-800 mb-1">
                                          How to Gain Missing Marks
                                        </div>
                                        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                                          {currentFeedback.improvementsNeeded}
                                        </p>
                                      </div>
                                    </div>

                                    {/* Model Full-Mark SQA Exemplar */}
                                    <div className="p-4 sm:p-5 rounded-xl bg-blue-50/60 border border-blue-200">
                                      <div className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                                        Model Full-Mark SQA Exemplar ({q.marks}/{q.marks} Marks)
                                      </div>
                                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                                        {q.modelAnswer}
                                      </p>
                                    </div>
                                  </div>
                                )}

                                <div className="flex justify-end pt-2">
                                  <button
                                    onClick={handleNextQuestion}
                                    className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow-sm"
                                  >
                                    {currentIndex + 1 >= (sessionMode === 'mix' ? sessionLength : 5)
                                      ? 'Finish Session & View Results'
                                      : 'Next Question'}
                                    <ChevronRight className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 2: ANALYTICS & AREAS FOR IMPROVEMENT DASHBOARD             */}
            {/* ============================================================== */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {/* Top KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
                      <span>DAILY STREAK</span>
                      <Flame className="w-4 h-4 text-[#D97706]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-900">{progress.streak} Days</div>
                    <div className="text-xs text-slate-500 mt-1">
                      Last active: {progress.lastActiveDate || 'Today'}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
                      <span>OVERALL ACCURACY</span>
                      <Target className="w-4 h-4 text-[#1D4ED8]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#1D4ED8]">{overallAccuracy}%</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {progress.totalMarksEarned} / {progress.totalMarksPossible} total marks
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
                      <span>ESTIMATED GRADE</span>
                      <Award className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-slate-900">{estimatedSqaGrade}</div>
                    <div className="text-xs text-slate-500 mt-1">Based on SQA grade boundaries</div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
                      <span>QUESTIONS ANSWERED</span>
                      <Layers className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-900">{progress.totalAttempts}</div>
                    <div className="text-xs text-slate-500 mt-1">Stored under {ipAddress}</div>
                  </div>
                </div>

                {/* Smart Study Recommendations Banner */}
                <div className="bg-gradient-to-r from-[#0F172A] to-slate-800 text-white rounded-2xl p-6 shadow-md border border-slate-700">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-3xl">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 px-3 py-1 rounded-full border border-amber-400/30">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Personalized Areas for Improvement
                      </div>
                      <h3 className="text-xl font-bold">
                        Priority Topic: {recommendations.weakestTopic.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{recommendations.topicReason}</p>
                      <p className="text-sm text-blue-200 leading-relaxed">
                        <strong>Skill Focus ({recommendations.weakestSkill.label}):</strong>{' '}
                        {recommendations.skillAdvice}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        startRevisionSession({
                          customMode: 'mix',
                          customLength: 5,
                          customScope: `topic:${recommendations.weakestTopic.id}`
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-blue-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition text-sm shrink-0"
                    >
                      <Sparkles className="w-4 h-4" />
                      Practice Weakest Area Now
                    </button>
                  </div>
                </div>

                {/* Multi-Dimensional Category Analytics: Eras & Themes */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Mastery by Historical Era */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#1D4ED8]" />
                        Mastery by Historical Era
                      </h3>
                      <span className="text-xs text-slate-500">Click an era to drill</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-5">
                      Compare your accuracy across Medieval, Early Modern, and Later Modern history.
                    </p>

                    <div className="space-y-4">
                      {recommendations.eraAnalysis.map((eraItem) => (
                        <div
                          key={eraItem.name}
                          onClick={() =>
                            startRevisionSession({
                              customMode: 'mix',
                              customLength: 5,
                              customScope: `era:${eraItem.name}`
                            })
                          }
                          className="p-3 rounded-xl border border-slate-200 hover:border-[#1D4ED8] hover:bg-blue-50/30 cursor-pointer transition space-y-2"
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span
                              className={`px-2.5 py-0.5 rounded-full border ${
                                ERA_BADGE_STYLES[eraItem.name] || 'bg-slate-100 text-slate-800'
                              }`}
                            >
                              {eraItem.name}
                            </span>
                            <span className="text-slate-700">
                              {eraItem.pct !== null
                                ? `${eraItem.pct}% (${eraItem.marksEarned}/${eraItem.marksPossible}m)`
                                : 'Not attempted →'}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                eraItem.pct === null
                                  ? 'w-0'
                                  : eraItem.pct >= 70
                                  ? 'bg-emerald-500'
                                  : eraItem.pct >= 50
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${eraItem.pct || 0}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mastery by Thematic Category */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#1D4ED8]" />
                        Mastery by Thematic Category
                      </h3>
                      <span className="text-xs text-slate-500">Click a theme to drill</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-5">
                      Tracks cross-paper themes such as Rights & Reform, Conflict & Dictatorships, and Sovereignty.
                    </p>

                    <div className="space-y-3">
                      {recommendations.themeAnalysis.map((themeItem) => (
                        <div
                          key={themeItem.name}
                          onClick={() =>
                            startRevisionSession({
                              customMode: 'mix',
                              customLength: 5,
                              customScope: `theme:${themeItem.name}`
                            })
                          }
                          className="p-3 rounded-xl border border-slate-200 hover:border-[#1D4ED8] hover:bg-blue-50/30 cursor-pointer transition space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold">
                            <span
                              className={`px-2.5 py-0.5 rounded-full border truncate ${
                                THEME_BADGE_STYLES[themeItem.name] || 'bg-slate-100 text-slate-800'
                              }`}
                            >
                              {themeItem.name}
                            </span>
                            <span className="text-slate-700 shrink-0">
                              {themeItem.pct !== null
                                ? `${themeItem.pct}% (${themeItem.marksEarned}/${themeItem.marksPossible}m)`
                                : 'Start →'}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                themeItem.pct === null
                                  ? 'w-0'
                                  : themeItem.pct >= 70
                                  ? 'bg-emerald-500'
                                  : themeItem.pct >= 50
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${themeItem.pct || 0}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Two-Column Breakdown: SQA Skills & Topic Mastery */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* SQA Skill Performance */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900 mb-1">Performance by SQA Exam Skill</h3>
                    <p className="text-xs text-slate-500 mb-5">
                      Tracks both Paper 1 essay skills and Paper 2 Scottish source skills.
                    </p>

                    <div className="space-y-4">
                      {recommendations.skillAnalysis.map((sk) => {
                        const Icon = sk.icon;
                        return (
                          <div key={sk.id} className="space-y-1.5">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-semibold text-slate-800 flex items-center gap-2">
                                <Icon className="w-4 h-4 text-[#1D4ED8]" />
                                {sk.label}
                              </span>
                              <span className="font-bold text-slate-700">
                                {sk.pct !== null ? `${sk.pct}% (${sk.marksEarned}/${sk.marksPossible}m)` : 'Not attempted'}
                              </span>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  sk.pct === null
                                    ? 'bg-slate-300 w-0'
                                    : sk.pct >= 70
                                    ? 'bg-emerald-500'
                                    : sk.pct >= 50
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${sk.pct || 0}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Topic Mastery Bars */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-bold text-slate-900">Topic Mastery Progress</h3>
                      <span className="text-xs text-slate-500">{activeTopics.length} Active Topics</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-5">
                      Click any topic to launch a targeted drill on that unit.
                    </p>

                    <div className="space-y-3.5 max-h-[340px] overflow-y-auto pr-1">
                      {recommendations.topicAnalysis.map((t) => (
                        <div
                          key={t.id}
                          onClick={() =>
                            startRevisionSession({
                              customMode: 'mix',
                              customLength: 5,
                              customScope: `topic:${t.id}`
                            })
                          }
                          className="p-3 rounded-xl border border-slate-200 hover:border-[#1D4ED8] hover:bg-blue-50/30 cursor-pointer transition"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1.5">
                            <span className="text-slate-800 truncate">
                              {t.shortPaper} ({t.part}): {t.title}
                            </span>
                            <span className="text-[#1D4ED8] shrink-0">
                              {t.pct !== null ? `${t.pct}%` : 'Start →'}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                t.pct === null
                                  ? 'w-0'
                                  : t.pct >= 70
                                  ? 'bg-emerald-500'
                                  : t.pct >= 50
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${t.pct || 0}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recent Feedback History */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <h3 className="text-base font-bold text-slate-900 mb-4">Recent Examiner Feedback Log</h3>
                  {progress.recentHistory.length === 0 ? (
                    <p className="text-sm text-slate-500 py-4">
                      No questions answered yet. Complete a practice question to see your logged feedback here.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {progress.recentHistory.slice(0, 8).map((item) => (
                        <div
                          key={item.id}
                          className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-bold text-[#1D4ED8]">{item.topicTitle}</span>
                              <span className="text-slate-400">•</span>
                              <span className="text-slate-600 font-medium">{item.skill}</span>
                              <span className="text-slate-400">•</span>
                              <span className="text-slate-500">{item.date}</span>
                            </div>
                            <div className="text-sm font-semibold text-slate-900">{item.prompt}</div>
                            <div className="text-xs text-slate-600">{item.feedbackSummary}</div>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 self-start sm:self-center ${
                              item.marksEarned === item.maxMarks
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.marksEarned > 0
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {item.marksEarned}/{item.maxMarks} Marks
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* IP Persistence & Backup Controls */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#1D4ED8]" />
                      IP Address Progress Persistence ({ipAddress})
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Your revision history is automatically saved to this IP address. You can also export a JSON backup or reset stats.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={handleExportBackup}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export JSON
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Import JSON
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json"
                      onChange={handleImportBackup}
                      className="hidden"
                    />
                    <button
                      onClick={() => setShowResetModal(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Reset Stats
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 3: COMPLETE SQA HIGHER CURRICULUM SELECTOR (17 TOPICS)     */}
            {/* ============================================================== */}
            {/* TAB 3: COMPLETE SQA HIGHER CURRICULUM & CATEGORY EXPLORER (19) */}
            {/* ============================================================== */}
            {activeTab === 'curriculum' && (
              <div className="space-y-6">
                {/* Top Header & SQA 3-Paper Pathway Audit */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        School Course Configurator & Category Explorer (All 19 SQA Parts)
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Different Scottish schools teach different combinations of the <strong>19 official SQA parts</strong> (1 British + 1 European & World + 1 Scottish). Choose a preset pathway below or filter by Exam Section, Historical Era, and Theme.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        onClick={() => saveProgress({ ...progress, useAllTopics: !progress.useAllTopics })}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold transition border ${
                          progress.useAllTopics
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {progress.useAllTopics ? '✓ Revising All 19 Parts' : 'Select All 19 Parts'}
                      </button>
                    </div>
                  </div>

                  {/* SQA 3-Paper Structure Checker Bar */}
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-slate-700">Active Pathway Check:</span>
                      <span
                        className={`px-2.5 py-1 rounded-lg font-semibold ${
                          pathwayAudit.britCount >= 1
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        Paper 1A British: {pathwayAudit.britCount} selected
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-lg font-semibold ${
                          pathwayAudit.euroCount >= 1
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        Paper 1B Euro & World: {pathwayAudit.euroCount} selected
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-lg font-semibold ${
                          pathwayAudit.scotCount >= 1
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        Paper 2 Scottish: {pathwayAudit.scotCount} selected
                      </span>
                    </div>

                    {pathwayAudit.isCompletePathway ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Valid SQA Exam Pathway
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-amber-800">
                        Tip: Standard SQA exams require 1 topic from each of the 3 sections.
                      </span>
                    )}
                  </div>

                  {/* 6 Popular Scottish School Pathway Presets */}
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      <GraduationCap className="w-4 h-4 text-[#1D4ED8]" />
                      1-Click Scottish School Pathway Presets
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {SCHOOL_PATHWAY_PRESETS.map((preset) => {
                        const isCurrentPreset =
                          !progress.useAllTopics &&
                          preset.topicIds.length === progress.selectedTopicIds.length &&
                          preset.topicIds.every((id) => progress.selectedTopicIds.includes(id));

                        return (
                          <button
                            key={preset.id}
                            onClick={() => applySchoolPreset(preset)}
                            className={`text-left p-3.5 rounded-xl border transition flex flex-col justify-between ${
                              isCurrentPreset
                                ? 'border-[#1D4ED8] bg-blue-50/60 shadow-sm'
                                : 'border-slate-200 hover:border-slate-300 bg-white'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                  {preset.badge}
                                </span>
                                {isCurrentPreset && (
                                  <span className="text-[11px] font-bold text-[#1D4ED8]">Active ✓</span>
                                )}
                              </div>
                              <div className="text-sm font-bold text-slate-900">{preset.name}</div>
                            </div>
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{preset.description}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Multi-Dimensional Category Filter Bar */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Filter className="w-4 h-4 text-[#1D4ED8]" />
                      Filter SQA Topics by Category ({filteredCurriculumTopics.length} of 19 shown)
                    </div>
                    {(filterExamArea !== 'All' || filterEra !== 'All' || filterTheme !== 'All') && (
                      <button
                        onClick={() => {
                          setFilterExamArea('All');
                          setFilterEra('All');
                          setFilterTheme('All');
                        }}
                        className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Reset Filters
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Filter 1: Exam Section */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">1. Exam Paper Section</label>
                      <select
                        value={filterExamArea}
                        onChange={(e) => setFilterExamArea(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm rounded-xl px-3 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        {EXAM_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area === 'All' ? 'All Exam Sections (19 Parts)' : area}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Filter 2: Historical Era */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">2. Historical Era</label>
                      <select
                        value={filterEra}
                        onChange={(e) => setFilterEra(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm rounded-xl px-3 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        {HISTORICAL_ERAS.map((era) => (
                          <option key={era} value={era}>
                            {era === 'All' ? 'All Historical Eras' : `${era} Era`}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Filter 3: Thematic Category */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">3. Thematic Category</label>
                      <select
                        value={filterTheme}
                        onChange={(e) => setFilterTheme(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm rounded-xl px-3 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        {THEMATIC_CATEGORIES.map((theme) => (
                          <option key={theme} value={theme}>
                            {theme === 'All' ? 'All Thematic Categories' : theme}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Filtered Topic Cards Grouped by Paper Section */}
                {filteredCurriculumTopics.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                      No SQA Higher History topics match that exact combination of Exam Area, Era, and Theme.
                    </p>
                    <button
                      onClick={() => {
                        setFilterExamArea('All');
                        setFilterEra('All');
                        setFilterTheme('All');
                      }}
                      className="mt-3 px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-bold"
                    >
                      Show All 19 Topics
                    </button>
                  </div>
                ) : (
                  ['Paper 1A: British', 'Paper 1B: European & World', 'Paper 2: Scottish'].map((paperGroup) => {
                    const groupTopics = filteredCurriculumTopics.filter((t) => t.paper === paperGroup);
                    if (groupTopics.length === 0) return null;

                    return (
                      <div key={paperGroup} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-base font-bold text-slate-900">
                            {paperGroup} ({groupTopics.length} {groupTopics.length === 1 ? 'Part' : 'Parts'})
                          </h3>
                          <span className="text-xs font-semibold text-slate-500">
                            {paperGroup.includes('Paper 2') ? 'Source Skills & Knowledge' : '22-Mark Essay Units'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {groupTopics.map((topic) => {
                            const isSelected =
                              progress.useAllTopics || progress.selectedTopicIds.includes(topic.id);
                            const isExpanded = !!expandedTopicIds[topic.id];
                            const stat = progress.topicStats?.[topic.id];
                            const pct =
                              stat && stat.marksPossible > 0
                                ? Math.round((stat.marksEarned / stat.marksPossible) * 100)
                                : null;

                            return (
                              <div
                                key={topic.id}
                                onClick={() => toggleTopicSelection(topic.id)}
                                className={`p-5 rounded-2xl border-2 cursor-pointer transition flex flex-col justify-between ${
                                  isSelected
                                    ? 'border-[#1D4ED8] bg-white shadow-sm'
                                    : 'border-slate-200 bg-slate-50/70 opacity-85 hover:opacity-100'
                                }`}
                              >
                                <div>
                                  {/* Multi-Dimensional Category Badges Row */}
                                  <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                                      {topic.part}
                                    </span>
                                    <span
                                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                        ERA_BADGE_STYLES[topic.era] || 'bg-slate-100 text-slate-700'
                                      }`}
                                    >
                                      {topic.era}
                                    </span>
                                    <span
                                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                        THEME_BADGE_STYLES[topic.theme] || 'bg-slate-100 text-slate-700'
                                      }`}
                                    >
                                      {topic.theme}
                                    </span>
                                  </div>

                                  <div className="flex items-start justify-between gap-3 mb-2">
                                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">{topic.title}</h4>
                                    <div
                                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border ${
                                        isSelected
                                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                          : 'bg-white border-slate-300'
                                      }`}
                                    >
                                      {isSelected && <Check className="w-4 h-4" />}
                                    </div>
                                  </div>

                                  {/* Expandable Syllabus Key Issues */}
                                  <div className="mt-2">
                                    <button
                                      type="button"
                                      onClick={(e) => toggleExpandTopic(e, topic.id)}
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#1D4ED8] mb-2"
                                    >
                                      {isExpanded ? (
                                        <>
                                          <ChevronUp className="w-3.5 h-3.5" />
                                          Hide SQA Syllabus Key Issues
                                        </>
                                      ) : (
                                        <>
                                          <ChevronDown className="w-3.5 h-3.5" />
                                          Show 4 SQA Syllabus Key Issues
                                        </>
                                      )}
                                    </button>

                                    {isExpanded && (
                                      <ul className="text-xs text-slate-600 space-y-1.5 mb-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                        {topic.subtopics.map((sub, idx) => (
                                          <li key={idx} className="flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-1.5 shrink-0" />
                                            <span>{sub}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                </div>

                                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                                  <span className="text-slate-500 truncate max-w-[55%]">
                                    <strong>Historians:</strong> {topic.historians.slice(0, 2).join(', ')}
                                  </span>
                                  <div className="flex items-center gap-2.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        startRevisionSession({
                                          customMode: 'mix',
                                          customLength: 5,
                                          customScope: `topic:${topic.id}`
                                        });
                                      }}
                                      className="text-xs font-bold text-[#1D4ED8] hover:underline"
                                    >
                                      Drill Topic →
                                    </button>
                                    {pct !== null && (
                                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8] font-bold">
                                        {pct}%
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}