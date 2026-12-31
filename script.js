'use strict';

const questions = [
  {
    n: 1,
    q: 'Deficiency of Vitamin D causes',
    o: ['Rickets', 'Night blindness', 'Goitre', 'None of the above'],
    a: 'A',
    e: 'Vitamin D helps the body absorb calcium and phosphorus. Severe deficiency in children leads to poor mineralisation of growing bones, causing rickets; in adults it can cause osteomalacia.'
  },
  {
    n: 2,
    q: 'From the point of view of evolution of living organisms, which of the following set of animals is a correct sequence of evolution?',
    o: ['Whale, Kangaroo, Echidna', 'Echidna, Whale, Kangaroo', 'Kangaroo, Whale, Echidna', 'Echidna, Kangaroo, Whale'],
    a: 'D',
    e: 'The intended sequence moves from monotremes to marsupials to placental mammals: the echidna is a monotreme, the kangaroo is a marsupial, and the whale is a placental mammal. This is a broad evolutionary grouping, not a direct ancestor-to-descendant chain.'
  },
  {
    n: 3,
    q: 'Which of the following is the softest metal?',
    o: ['Cesium', 'Lead', 'Gold', 'Silver'],
    a: 'A',
    e: 'Cesium is an alkali metal with very low hardness and a low melting point. It is extremely soft and can be cut easily, although it reacts vigorously with air and water.'
  },
  {
    n: 4,
    q: 'Which of the following laws state that the orbits of the planets are ellipses, with the Sun at one focus of the ellipse?',
    o: ['Kepler’s First law', 'Kepler’s Second law', 'Kepler’s Third law', 'None of the above'],
    a: 'A',
    e: 'Kepler’s First Law, also called the law of orbits, states that each planet moves in an elliptical orbit with the Sun at one focus. The Second Law concerns equal areas in equal times, while the Third Law relates orbital period to orbital size.'
  },
  {
    n: 5,
    q: 'Taxonomy is a science that deals with',
    o: ['Anatomy', 'Morphology', 'Economic uses', 'Classification'],
    a: 'D',
    e: 'Taxonomy is the branch of biology concerned with identifying, naming and classifying organisms into groups based on their characteristics and relationships.'
  },
  {
    n: 6,
    q: 'Which institution launched Renewable Grid Integration Laboratory and Green Hydrogen Laboratory?',
    o: ['IIT Madras', 'IIT Roorkee', 'NIT Warangal', 'NIT Tiruchirappalli'],
    a: 'B',
    e: 'IIT Roorkee inaugurated both laboratories in its Department of Hydro and Renewable Energy. The facilities support research on integrating renewable electricity into the grid and developing green-hydrogen technologies.'
  },
  {
    n: 7,
    q: 'World’s first ever “Plastic Fall” has been predicted in which city?',
    o: ['New York', 'Kyiv', 'Paris', 'Berlin'],
    a: 'C',
    e: 'A forecast of airborne microplastic deposition predicted a “plastic fall” over Paris. The term describes tiny plastic particles settling from the atmosphere; it is not ordinary rain made of plastic.'
  },
  {
    n: 8,
    q: 'Which of the following has been included by UNESCO in the list of literature signifying World Human Heritage?',
    o: ['Rig Veda', 'Sama Veda', 'Yajur Veda', 'Atharva Veda'],
    a: 'A',
    e: 'A collection of Rigveda manuscripts was inscribed in UNESCO’s Memory of the World Register in 2007. The recognition is for the documentary manuscripts, not a World Heritage Site inscription.'
  },
  {
    n: 9,
    q: 'Which of the following was the fifth Peshwa?',
    o: ['Narayan Rao', 'Sawai Madhav Rao', 'Raghunath Rao', 'Baji Rao II'],
    a: 'A',
    e: 'Narayan Rao became the fifth Peshwa of the Maratha Empire in 1772. His tenure was short; he was succeeded by the posthumous infant Madhav Rao II, also known as Sawai Madhav Rao.'
  },
  {
    n: 10,
    q: '“Go Back to Vedas.” Who among the following gave this motto?',
    o: ['Swami Vivekananda', 'Swami Dayananda Saraswati', 'Ramakrishna Paramahamsa', 'None of the above'],
    a: 'B',
    e: 'Swami Dayananda Saraswati advocated a return to the authority and teachings of the Vedas. He founded the Arya Samaj in 1875.'
  },
  {
    n: 11,
    q: 'Gopal Krishna Gokhale published which of the following newspapers in 1911?',
    o: ['Rast Goftar', 'Hitavada', 'The Voice of India', 'The Soul of India'],
    a: 'B',
    e: 'Gopal Krishna Gokhale founded the English-language newspaper The Hitavada in Nagpur in 1911. It promoted public discussion and nationalist reform.'
  },
  {
    n: 12,
    q: 'Which among the following is not a hot wind?',
    o: ['Sirocco', 'Chinook', 'Mistral', 'Loo'],
    a: 'C',
    e: 'The Mistral is a cold, dry and strong northerly wind that blows through southern France. The Sirocco, Chinook and Loo are generally described as warm or hot winds.'
  },
  {
    n: 13,
    q: 'What is the radius of the Earth?',
    o: ['5500 km', '6370 km', '7560 km', '10670 km'],
    a: 'B',
    e: 'The mean radius of Earth is about 6,371 kilometres. The planet is slightly flattened at the poles, so its equatorial and polar radii differ.'
  },
  {
    n: 14,
    q: 'What is the length of the coastline of India, including the coastline of the Andaman and Nicobar Islands?',
    o: ['5517 km', '7517 km', '6518 km', '7218 km'],
    a: 'B',
    e: 'The traditional figure used in this question set is approximately 7,516.6 km, rounded to 7,517 km, including the island coastlines. Coastline figures can change with measurement methods and later official revisions.'
  },
  {
    n: 15,
    q: 'What is the name of the channel that separates the Andaman Islands from the Nicobar Islands in the Bay of Bengal?',
    o: ['9 Degree Channel', '10 Degree Channel', '11 Degree Channel', '12 Degree Channel'],
    a: 'B',
    e: 'The Ten Degree Channel, close to 10° north latitude, separates the Andaman group from the Nicobar group.'
  },
  {
    n: 16,
    q: 'Which of the following is geographically closest to Great Nicobar?',
    o: ['Sri Lanka', 'Java', 'Borneo', 'Sumatra'],
    a: 'D',
    e: 'The Indonesian island of Sumatra lies closest to Great Nicobar, south of the Nicobar group. Java and Borneo are farther away.'
  },
  {
    n: 17,
    q: 'Prithviraj Tondaiman, who was seen in the news, plays which sport?',
    o: ['Cricket', 'Shooting', 'Football', 'Squash'],
    a: 'B',
    e: 'Prithviraj Tondaiman is an Indian sport shooter who competes in the trap event. He won an individual bronze at the ISSF Shotgun World Cup in Lonato in 2023.'
  },
  {
    n: 18,
    q: 'Who started the process of decentralisation of finances in India?',
    o: ['Lord Rippon', 'Lord Mayo', 'Lord Curzon', 'Lord Minto'],
    a: 'B',
    e: 'Lord Mayo’s financial decentralisation resolution of 1870 began transferring certain expenditure responsibilities to provincial governments and encouraged local financial administration.'
  },
  {
    n: 19,
    q: 'The first telegraph line between Calcutta and Diamond Harbour was opened in which year?',
    o: ['1851', '1858', '1907', '1909'],
    a: 'A',
    e: 'The experimental electric telegraph line between Calcutta and Diamond Harbour was opened in 1851. It was an early milestone in the development of telegraph communication in India.'
  },
  {
    n: 20,
    q: 'Which instrument is used to record earthquake waves?',
    o: ['Hydrograph', 'Seismograph', 'Richter scale', 'Pycnometer'],
    a: 'B',
    e: 'A seismograph detects and records ground motion caused by earthquakes. The Richter scale is a magnitude scale, not a recording instrument.'
  },
  {
    n: 21,
    q: 'Which article of the Indian Constitution provides for a Governor?',
    o: ['Article 152', 'Article 153', 'Article 154', 'Article 156'],
    a: 'B',
    e: 'Article 153 provides that there shall be a Governor for each State. Article 154 deals with the executive power of the State, while Article 156 concerns the Governor’s term of office.'
  },
  {
    n: 22,
    q: 'Which of the following is not appointed by the President of India?',
    o: ['Prime Minister', 'Chief Election Commissioner', 'Vice-President', 'Governor'],
    a: 'C',
    e: 'The Vice-President is elected by an electoral college consisting of members of both Houses of Parliament. The President appoints the Prime Minister, Governors and the Chief Election Commissioner.'
  },
  {
    n: 23,
    q: 'Uttar Pradesh shares its borders with how many states?',
    o: ['5', '6', '7', '8'],
    a: 'D',
    e: 'Uttar Pradesh borders eight states: Uttarakhand, Himachal Pradesh, Haryana, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand and Bihar. It also borders the National Capital Territory of Delhi, which is not a state.'
  },
  {
    n: 24,
    q: 'India’s first tribal circuit tourism project was launched in which state?',
    o: ['Assam', 'Rajasthan', 'Madhya Pradesh', 'Chhattisgarh'],
    a: 'D',
    e: 'The first tribal circuit project under the Swadesh Darshan scheme was launched in Chhattisgarh in 2018. The project connected a number of tribal and cultural destinations in the state.'
  },
  {
    n: 25,
    q: 'Which of the following is an indirect tax?',
    o: ['Capital Gains Tax', 'Excise Duty', 'Wealth Tax', 'Estate Duty'],
    a: 'B',
    e: 'Excise duty is an indirect tax traditionally levied on the manufacture of goods. The other listed taxes are direct taxes because the liability falls on the person or entity on whom they are imposed.'
  },
  {
    n: 26,
    q: 'What is the pH of human blood?',
    o: ['8.2', '7.4', '6.5', '7'],
    a: 'B',
    e: 'Normal arterial blood is slightly alkaline, with a tightly regulated pH of approximately 7.35–7.45. The commonly quoted average is 7.4.'
  },
  {
    n: 27,
    q: 'The winners of the Pulitzer Prize 2023, which had been announced, are given in which field?',
    o: ['Physics', 'Medicine', 'Journalism', 'Peace'],
    a: 'C',
    e: 'The Pulitzer Prizes are especially known for recognising excellence in journalism. They also include awards for books, drama and music, but “Journalism” is the correct option in this question.'
  },
  {
    n: 28,
    q: 'Which male player won the ICC Player of the Month award for April 2023?',
    o: ['Joe Root (England)', 'Suryakumar Yadav (India)', 'Travis Head (Australia)', 'Fakhar Zaman (Pakistan)'],
    a: 'D',
    e: 'Pakistan batter Fakhar Zaman won the ICC Men’s Player of the Month award for April 2023 after scoring two centuries in the ODI series against New Zealand, including an unbeaten 180.'
  },
  {
    n: 29,
    q: 'On which date is National Technology Day celebrated every year in India?',
    o: ['9 May', '10 May', '11 May', '12 May'],
    a: 'C',
    e: 'National Technology Day is observed on 11 May. The date commemorates the 1998 Pokhran-II nuclear tests and recognises achievements in science and technology.'
  },
  {
    n: 30,
    q: 'Who was the fastest batsman to score a fifty in 13 balls in the IPL at the time of this paper?',
    o: ['Tilak Varma', 'Nicholas Pooran', 'Yashasvi Jaiswal', 'Andre Russell'],
    a: 'C',
    e: 'Yashasvi Jaiswal scored an IPL half-century from 13 balls for Rajasthan Royals against Kolkata Knight Riders on 11 May 2023, setting the league record at that time.'
  },
  {
    n: 31,
    q: 'A National Day is observed across India every year on 16 May to spread awareness about which disease?',
    o: ['Chikungunya', 'Dengue', 'Malaria', 'Zika virus'],
    a: 'B',
    e: 'National Dengue Day is observed on 16 May in India to raise awareness about dengue prevention, early detection and control of the mosquito that spreads the disease.'
  },
  {
    n: 32,
    q: 'Which two states celebrate their foundation day every year on 1 May?',
    o: ['Rajasthan and Gujarat', 'Maharashtra and Madhya Pradesh', 'Punjab and Haryana', 'Maharashtra and Gujarat'],
    a: 'D',
    e: 'Maharashtra and Gujarat were formed on 1 May 1960 after the bilingual Bombay State was divided on linguistic lines. The date is celebrated as Maharashtra Day and Gujarat Day.'
  },
  {
    n: 33,
    q: 'When is the International Day for Biological Diversity celebrated every year?',
    o: ['18 May', '20 May', '21 May', '22 May'],
    a: 'D',
    e: 'The United Nations observes the International Day for Biological Diversity on 22 May to increase understanding and awareness of biodiversity issues.'
  },
  {
    n: 34,
    q: 'Who was appointed as the new Central Vigilance Commissioner (CVC) in 2023?',
    o: ['Girdhari Mal Rajput', 'Praveen Kumar Srivastava', 'Ashish Singh Chowdhary', 'Surendra Singh Madhav'],
    a: 'B',
    e: 'Praveen Kumar Srivastava was sworn in as Central Vigilance Commissioner on 29 May 2023 at Rashtrapati Bhavan.'
  },
  {
    n: 35,
    q: 'Which Indian-origin person became the new President of the World Bank in 2023?',
    o: ['Ravindra Jha', 'Manish Mittal', 'Ajay Banga', 'Ajit Mohan'],
    a: 'C',
    e: 'The World Bank’s Executive Directors selected Ajay Banga as its 14th President on 3 May 2023. His five-year term began on 2 June 2023.'
  },
  {
    n: 36,
    q: 'Natural rubber is the main produce of which region?',
    o: ['South America', 'Southeast Asia', 'Central Africa', 'Mediterranean region'],
    a: 'B',
    e: 'Commercial natural-rubber production is concentrated in Southeast Asia, particularly in countries such as Thailand, Indonesia and Vietnam. The rubber tree is native to the Amazon basin, but large-scale cultivation shifted to Asia.'
  },
  {
    n: 37,
    q: 'Which of the following is a metamorphic rock?',
    o: ['Marble', 'Limestone', 'Granite', 'Coal'],
    a: 'A',
    e: 'Marble forms when limestone is altered by heat and pressure. Limestone is sedimentary, while granite is igneous.'
  },
  {
    n: 38,
    q: 'Most countries of Southeast Asia come under which natural region?',
    o: ['Temperate tropical climate', 'Monsoon region', 'Hot desert region', 'Savannah region'],
    a: 'B',
    e: 'Much of Southeast Asia experiences tropical monsoon or closely related equatorial climates, with seasonal rainfall patterns strongly influenced by monsoon winds.'
  },
  {
    n: 39,
    q: 'Which is the largest producer of cardamom in the world?',
    o: ['India', 'Guatemala', 'Mexico', 'Malagasy'],
    a: 'B',
    e: 'Guatemala became the world’s leading producer and exporter of green cardamom around 1980, overtaking India. India remains an important producer and consumer.'
  },
  {
    n: 40,
    q: 'In which rocks is petroleum (mineral oil) found?',
    o: ['Igneous', 'Newly graded', 'Ancient layered', 'Converted'],
    a: 'C',
    flag: true,
    e: 'Petroleum normally accumulates in porous sedimentary rocks, such as sandstone and limestone, beneath an impermeable cap rock. “Ancient layered” appears to be the intended option because sedimentary rocks are deposited in layers.',
    note: 'The options use non-standard wording. The scientifically correct term is “sedimentary rocks”; option C is the closest intended choice, not a standard geological name.'
  },
  {
    n: 41,
    q: 'Which of the following is a landlocked country?',
    o: ['Chile', 'Bolivia', 'Brazil', 'Uruguay'],
    a: 'B',
    e: 'Bolivia is landlocked and has no direct coastline. Chile, Brazil and Uruguay all have coastlines on the Atlantic or Pacific region.'
  },
  {
    n: 42,
    q: 'What is the brightest star in the night sky?',
    o: ['Alpha Centauri', 'Barnard’s Star', 'Nebula', 'Sirius'],
    a: 'D',
    e: 'Sirius, in the constellation Canis Major, is the brightest star in the night sky as seen from Earth. The Sun is brighter overall but is not counted as a night-sky star.'
  },
  {
    n: 43,
    q: 'The Semang tribe is traditionally associated with which place?',
    o: ['Malaysia', 'Central Africa', 'Kalahari', 'Tundra region'],
    a: 'A',
    e: 'The Semang are Indigenous Orang Asli groups of the Malay Peninsula, mainly associated with parts of present-day Malaysia and southern Thailand.'
  },
  {
    n: 44,
    q: 'Which is the first National Park of India?',
    o: ['Kanha National Park', 'Dudhwa National Park', 'Rajaji National Park', 'Corbett National Park'],
    a: 'D',
    e: 'Corbett National Park was established in 1936 as Hailey National Park in the United Provinces. It is recognised as India’s first national park.'
  },
  {
    n: 45,
    q: 'In which of the following states is Dachigam Wildlife Sanctuary located?',
    o: ['West Bengal', 'Madhya Pradesh', 'Chhattisgarh', 'Jammu and Kashmir'],
    a: 'D',
    e: 'Dachigam National Park is near Srinagar in Jammu and Kashmir. It is especially known for the endangered Kashmir stag, or hangul.'
  },
  {
    n: 46,
    q: 'Tropical wet evergreen forests are found in',
    o: ['the Aravalli range', 'the Shillong Plateau', 'the Shivalik range', 'the peninsular plateau'],
    a: 'B',
    e: 'The high-rainfall parts of the Northeast, including the Khasi–Jaintia region of the Shillong Plateau, support tropical evergreen and semi-evergreen vegetation.'
  },
  {
    n: 47,
    q: 'Which of the following is a Kharif crop?',
    o: ['Mustard', 'Rice', 'Wheat', 'Barley'],
    a: 'B',
    e: 'Rice is generally a Kharif crop, sown with the onset of the southwest monsoon and harvested in autumn. Mustard, wheat and barley are usually Rabi crops.'
  },
  {
    n: 48,
    q: 'Which one of the following rivers is called the “Destroyer River”?',
    o: ['Narmada', 'Tapi', 'Kosi', 'Gandak'],
    a: 'C',
    e: 'The Kosi is notorious for destructive floods and frequent changes in its course, which have caused major damage in Bihar. It is more commonly known as the “Sorrow of Bihar”.'
  },
  {
    n: 49,
    q: 'Which of the following types of energy causes the least air pollution during operation?',
    o: ['Thermal energy', 'Hydro power', 'Nuclear power', 'Solar energy'],
    a: 'D',
    e: 'Solar photovoltaic systems generate electricity without combustion and therefore produce no direct air pollutants during operation. Manufacturing and disposal still have environmental impacts.'
  },
  {
    n: 50,
    q: 'In which state is the maximum expansion of mangrove vegetation found in India?',
    o: ['Goa', 'West Bengal', 'Andhra Pradesh', 'Odisha'],
    a: 'B',
    e: 'West Bengal contains the largest area of mangroves in India, particularly the Sundarbans, a vast tidal forest in the Ganga–Brahmaputra delta.'
  },
  {
    n: 51,
    q: 'Pingo topography is found in which of the following areas?',
    o: ['Desert', 'Seaside', 'Glaciation', 'Deep Sea'],
    a: 'C',
    e: 'Pingos are ice-cored mounds that develop in permafrost regions. They are characteristic of periglacial environments associated with cold-climate processes.'
  },
  {
    n: 52,
    q: 'In which country is the world’s maize belt found?',
    o: ['India', 'China', 'United States of America', 'Canada'],
    a: 'C',
    e: 'The Corn Belt is a major maize-growing region in the Midwestern United States, including states such as Iowa, Illinois, Nebraska and Indiana.'
  },
  {
    n: 53,
    q: 'Who is traditionally given credit for starting the Kumbh Mela?',
    o: ['Ashoka', 'Chandragupta II', 'Harsha Vardhana', 'None of the above'],
    a: 'C',
    e: 'In traditional general-knowledge accounts, Harsha Vardhana is credited with popularising the great religious gathering at Prayag, described by the Chinese traveller Xuanzang. The modern Kumbh Mela developed through a longer religious and historical tradition.'
  },
  {
    n: 54,
    q: 'Which one of the following pairs is not correctly matched?',
    o: ['Karpuramanjari – Harsha', 'Malavikagnimitra – Kalidasa', 'Mudrarakshasa – Vishakhadatta', 'Saundarananda – Ashvaghosha'],
    a: 'A',
    e: 'Karpuramanjari is a Sanskrit play written by Rajasekhara, not Harsha. The other pairs are correctly matched: Kalidasa wrote Malavikagnimitra, Vishakhadatta wrote Mudrarakshasa, and Ashvaghosha wrote Saundarananda.'
  },
  {
    n: 55,
    q: 'In which convention could Home Rule supporters successfully demonstrate their political power?',
    o: ['1916 Lucknow session of Congress', '1920 All India Trade Union Convention held in Bombay', '1918 Kisan Sabha held in U.P.', '1938 United A.I.T.U.C. held in Nagpur'],
    a: 'A',
    e: 'The 1916 Lucknow session of the Indian National Congress reflected the influence of the Home Rule movement and saw the Congress and Muslim League reach the Lucknow Pact.'
  },
  {
    n: 56,
    q: 'Where did Mahatma Gandhi first use the method of Satyagraha?',
    o: ['Dandi', 'Champaran', 'Kheda', 'Ahmedabad'],
    a: 'B',
    e: 'Among the Indian locations listed, Champaran in Bihar was where Gandhi launched his first Satyagraha in India in 1917, supporting indigo cultivators.',
    note: 'Strictly speaking, Gandhi first experimented with Satyagraha in South Africa in 1906. Champaran is the correct answer when the question means his first Satyagraha in India.'
  },
  {
    n: 57,
    q: 'Amrit Bazar Patrika was founded by',
    o: ['Girish Chandra Ghosh', 'Harishchandra Mukherjee', 'S. N. Banerjee', 'Shishir Kumar Ghosh'],
    a: 'D',
    e: 'Shishir Kumar Ghosh, along with his brother Motilal Ghosh, founded Amrita Bazar Patrika in 1868. It became an influential nationalist newspaper.'
  },
  {
    n: 58,
    q: 'Which of the following cities was a capital of the Chola kings?',
    o: ['Sanchi', 'Tanjore', 'Madurai', 'Trichirapalli'],
    a: 'B',
    e: 'Thanjavur (Tanjore) was an important Chola capital, especially under the Imperial Cholas. Gangaikonda Cholapuram later became another major Chola capital.'
  },
  {
    n: 59,
    q: 'National Housing Bank is a controlled undertaking of',
    o: ['Reserve Bank of India', 'NABARD', 'Unit Trust of India', 'Life Insurance Corporation of India'],
    a: 'A',
    flag: true,
    e: 'The National Housing Bank was established in 1988 as a wholly owned subsidiary of the Reserve Bank of India. This is the historical answer normally expected by older GK question banks.',
    note: 'The question is outdated if read as a statement about ownership in 2023: RBI transferred its entire stake to the Government of India in March 2019. NHB is now wholly owned by the Government of India; RBI continues to have regulatory functions over housing finance companies.'
  },
  {
    n: 60,
    q: 'In which year was the first Regional Rural Bank established?',
    o: ['1977', '1976', '1974', '1975'],
    a: 'D',
    e: 'The first Regional Rural Bank, Prathama Bank, was established on 2 October 1975 at Moradabad in Uttar Pradesh.'
  },
  {
    n: 61,
    q: 'Which is the first organic state in India?',
    o: ['Kerala', 'Sikkim', 'Assam', 'Arunachal Pradesh'],
    a: 'B',
    e: 'Sikkim became India’s first fully organic state in 2016 after its agricultural land was converted to certified organic farming and the state formally made the declaration.'
  },
  {
    n: 62,
    q: 'Which river is used for inland waterways in India?',
    o: ['Ganges', 'Kaveri', 'Mahi', 'Looni'],
    a: 'A',
    e: 'The Ganga forms National Waterway 1, which runs along the Ganga–Bhagirathi–Hooghly river system from Prayagraj to Haldia.'
  },
  {
    n: 63,
    q: 'IR-20 is a high-yielding variety of',
    o: ['Cotton', 'Rice', 'Wheat', 'Sugarcane'],
    a: 'B',
    e: 'IR-20 is an improved high-yielding variety of rice developed for cultivation in suitable tropical and subtropical conditions.'
  },
  {
    n: 64,
    q: 'The Economic Survey of India is published every year by',
    o: ['The Ministry of Finance', 'The Planning Commission', 'The Ministry of Industry', 'The Reserve Bank of India'],
    a: 'A',
    e: 'The Economic Survey is prepared by the Economic Division of the Department of Economic Affairs, Ministry of Finance, and is presented before the Union Budget.'
  },
  {
    n: 65,
    q: 'Which of the following states has the largest deposits of copper mineral?',
    o: ['Andhra Pradesh', 'Chhattisgarh', 'Jharkhand', 'Rajasthan'],
    a: 'D',
    e: 'Rajasthan has the largest copper-ore resources among Indian states. The Khetri copper belt in Jhunjhunu district is one of the country’s best-known copper-bearing regions.'
  },
  {
    n: 66,
    q: 'What is the position of the Indian railway network in the world?',
    o: ['Second', 'Third', 'Fourth', 'Fifth'],
    a: 'C',
    e: 'Indian Railways is commonly ranked as the world’s fourth-largest national railway network by size, after the United States, Russia and China. The ranking depends on whether route length or total track length is compared.'
  },
  {
    n: 67,
    q: 'The term “balance of payments” is used with reference to which of the following?',
    o: ['Annual sales of a factory', 'Tax collection', 'Import-export', 'None of the above'],
    a: 'C',
    e: 'The balance of payments records the economic transactions between a country’s residents and the rest of the world. It includes trade in goods and services as well as income, transfers and financial flows; import-export is the closest option.'
  },
  {
    n: 68,
    q: 'Which of the following sectors pays the highest tax in India?',
    o: ['Agricultural sector', 'Industrial sector', 'Transport sector', 'Banking sector'],
    a: 'B',
    e: 'Traditional Indian GK sources identify the industrial sector as the largest tax-contributing sector among these options. The question does not define a tax category or year, so the ranking should be treated as a broad textbook answer rather than a precise current statistic.'
  },
  {
    n: 69,
    q: 'What causes inflation?',
    o: ['Decline in production', 'Increase in money supply and decline in production', 'Increase in money supply', 'Increase in production'],
    a: 'B',
    e: 'Inflation can occur when money supply and aggregate demand rise faster than the economy’s output. A decline in production can also reduce supply, adding further upward pressure on prices.'
  },
  {
    n: 70,
    q: 'Whom does the Lok Sabha represent in India?',
    o: ['State legislatures', 'States and Union Territories', 'The Indian people', 'Political parties'],
    a: 'C',
    e: 'The Lok Sabha is the House of the People. Its members are directly elected by citizens, whereas the Rajya Sabha represents the States and Union Territories.'
  },
  {
    n: 71,
    q: 'The administration of a Panchayat Samiti is managed by a government official called the',
    o: ['Block Development Officer', 'Deputy Commissioner', 'Municipal Commissioner', 'Head of Panchayat Samiti'],
    a: 'A',
    e: 'The Block Development Officer (BDO) is the executive-level government official commonly responsible for coordinating block development administration and implementing the decisions and schemes associated with the Panchayat Samiti.'
  },
  {
    n: 72,
    q: 'Which constitutional amendments provide for reservation of one-third of seats for women in Municipalities and Gram Panchayats?',
    o: ['73rd and 74th Amendments', '82nd and 83rd Amendments', '72nd and 73rd Amendments', '74th and 75th Amendments'],
    a: 'A',
    e: 'The 73rd Amendment deals with Panchayats and the 74th Amendment deals with Municipalities. Both provide for at least one-third reservation of seats for women, including seats reserved for women belonging to Scheduled Castes and Scheduled Tribes.'
  },
  {
    n: 73,
    q: 'Who decides whether a Bill is a Money Bill or not?',
    o: ['President', 'Speaker of the Lok Sabha', 'Finance Secretary', 'Finance Minister'],
    a: 'B',
    e: 'Under Article 110(3) of the Constitution, if a question arises whether a Bill is a Money Bill, the decision of the Speaker of the Lok Sabha is final.'
  },
  {
    n: 74,
    q: 'The Union List, State List and Concurrent List are mentioned in detail in which Schedule of the Constitution?',
    o: ['Sixth', 'Seventh', 'Eighth', 'Ninth'],
    a: 'B',
    e: 'The Seventh Schedule contains the Union List, State List and Concurrent List, which divide legislative subjects between the Union and the States.'
  },
  {
    n: 75,
    q: 'Who elects the Vice-President of India?',
    o: ['The same electorate that elects the President', 'Members of the Rajya Sabha', 'An electoral college formed by members of Parliament', 'A joint sitting of Parliament'],
    a: 'C',
    e: 'The Vice-President is elected by an electoral college consisting of members of both Houses of Parliament. Unlike the President’s electoral college, it includes nominated as well as elected MPs and does not include State legislators.'
  },
  {
    n: 76,
    q: '__________ is used for the treatment of Amblyopia.',
    o: ['Concave lens', 'Convex lens', 'Bifocal lens', 'Cylindrical lens'],
    a: 'B',
    flag: true,
    e: 'Convex lenses can correct hypermetropia when long-sighted refractive error contributes to amblyopia. However, amblyopia treatment is based on the cause and may involve the correct glasses or contact lenses, patching the stronger eye, or atropine penalisation.',
    note: 'The question is medically oversimplified: no single lens treats every case of amblyopia. Option B is the likely intended exam answer, but the correct prescription depends on the patient’s refractive error.'
  },
  {
    n: 77,
    q: 'On the top of a hill, water starts boiling at a relatively low temperature because',
    o: ['Atmospheric pressure remains low', 'Atmospheric pressure remains high', 'It takes more heat to burn wood', 'The surrounding air is cold'],
    a: 'A',
    e: 'Atmospheric pressure decreases with altitude. Since water boils when its vapour pressure equals the surrounding pressure, it reaches boiling point at a lower temperature on a hill.'
  },
  {
    n: 78,
    q: 'The light yellow colour of cow’s milk is due to the presence of',
    o: ['Xanthophyll', 'Riboflavin', 'Vitamin B12', 'Keratin'],
    a: 'A',
    flag: true,
    e: 'Xanthophyll is a fat-soluble yellow carotenoid pigment found in plant material and can contribute to the yellow tint of milk fat. Riboflavin is water-soluble and is more associated with the yellow-green colour of whey.',
    note: 'The usual principal pigment responsible for the yellowish colour of cow’s milk fat is beta-carotene, which is not listed. Xanthophyll is the closest available option in this paper.'
  },
  {
    n: 79,
    q: 'The heat emitted or absorbed that changes the state of a substance but does not cause any change in temperature is called',
    o: ['Specific heat', 'Absorbed heat', 'Heat released', 'Latent heat'],
    a: 'D',
    e: 'Latent heat is energy absorbed or released during a change of state, such as melting or boiling, without changing the substance’s temperature during the phase transition.'
  },
  {
    n: 80,
    q: 'Apiculture is a scientific method related to the production of',
    o: ['Honey', 'Silk', 'Apple', 'Lac'],
    a: 'A',
    e: 'Apiculture is beekeeping: the scientific rearing and management of honeybees for honey, beeswax and other hive products.'
  },
  {
    n: 81,
    q: 'What tissue is a camel’s hump made of?',
    o: ['Skeletal tissue', 'Muscular tissue', 'Cartilage tissue', 'Sebaceous tissue'],
    a: 'D',
    flag: true,
    e: 'A camel’s hump stores fat that can be metabolised for energy when food is scarce. The correct biological term for this stored tissue is adipose tissue.',
    note: 'No option is technically correct. “Sebaceous tissue” is not the same as adipose tissue; sebaceous glands produce oily sebum. Option D may be the paper setter’s intended choice, but the accurate answer is adipose (fat) tissue.'
  },
  {
    n: 82,
    q: 'Sundew and Venus flytrap insectivorous plants move by',
    o: ['Vibratory speed', 'Tactile motion', 'Sniper speed', 'None of these'],
    a: 'B',
    e: 'These insectivorous plants respond to touch. Contact with trigger hairs or glandular structures causes specialised leaves to move and trap insects; this is a tactile response.'
  },
  {
    n: 83,
    q: 'A constitutional government, by definition, is a',
    o: ['Government by Legislature', 'Popular Government', 'Multi-party Government', 'Limited Government'],
    a: 'D',
    e: 'A constitutional government exercises power within limits established by a constitution. Its authority is constrained by rules, rights and institutional checks.'
  },
  {
    n: 84,
    q: 'Siachen Glacier is situated to the',
    o: ['North of Aksai Chin', 'East of Leh', 'East of Gilgit', 'North of Nubra Valley'],
    a: 'D',
    e: 'Siachen Glacier lies in the eastern Karakoram, to the north of the Nubra Valley in the Ladakh region.'
  },
  {
    n: 85,
    q: 'In which one of the following groups are all four countries members of the G20?',
    o: ['Argentina, Mexico, South Africa and Turkey', 'Australia, Canada, Malaysia and South Korea', 'Brazil, Iran, Canada and Vietnam', 'Indonesia, Japan, Singapore and New Zealand'],
    a: 'A',
    e: 'Argentina, Mexico, South Africa and Turkey were all G20 members in 2023. Malaysia, Iran, Vietnam, Singapore and New Zealand are not G20 members.'
  },
  {
    n: 86,
    q: 'Which protected area is well-known for conserving a hard-ground subspecies of the Indian swamp deer (barasingha), which is graminivorous?',
    o: ['Kanha National Park', 'Manas National Park', 'Mudumalai Wildlife Sanctuary', 'Tal Chhapar Wildlife Sanctuary'],
    a: 'A',
    e: 'Kanha National Park in Madhya Pradesh is famous for the conservation of the hard-ground barasingha, a specialised swamp-deer subspecies that feeds mainly on grasses.',
    note: 'The original paper contains the garbled word “kabgraminivorous”. It has been corrected here to “graminivorous”, meaning grass-eating.'
  },
  {
    n: 87,
    q: 'The chairpersons of public sector banks are selected by the',
    o: ['Banks Board Bureau', 'Reserve Bank of India', 'Union Ministry of Finance', 'Management of the concerned bank'],
    a: 'A',
    flag: true,
    e: 'The legacy answer in older question banks is the Banks Board Bureau (BBB), which recommended candidates for senior appointments in public sector banks.',
    note: 'The question is outdated for a 2023 paper. The Government constituted the Financial Services Institutions Bureau (FSIB) with effect from 1 July 2022, and transferred the BBB’s functions to it. FSIB is not listed among the options; A is only the older intended answer.'
  },
  {
    n: 88,
    q: 'Among the agricultural commodities imported by India, which one accounts for the highest imports by value over the five-year period referred to in the question?',
    o: ['Spices', 'Fresh fruits', 'Pulses', 'Vegetable oils'],
    a: 'D',
    e: 'Vegetable oils, especially edible oils such as palm, soybean and sunflower oil, have been a major high-value agricultural import for India and exceed the other listed categories in the period used by the source question.'
  },
  {
    n: 89,
    q: 'The Global Competitiveness Report is published by',
    o: ['International Monetary Fund', 'United Nations Conference on Trade and Development', 'World Economic Forum', 'World Bank'],
    a: 'C',
    e: 'The World Economic Forum publishes the Global Competitiveness Report, which compares factors affecting productivity and economic competitiveness across economies.'
  },
  {
    n: 90,
    q: 'Which one of the following is not a Harappan site?',
    o: ['Chanhudaro', 'Kot Diji', 'Sohgaura', 'Desalpur'],
    a: 'C',
    e: 'Chanhudaro, Kot Diji and Desalpur are associated with the Indus or Harappan civilisation. Sohgaura is known for an ancient copper-plate inscription and is not a Harappan site.'
  },
  {
    n: 91,
    q: 'In a given year in India, official poverty lines are higher in some States than in others because',
    o: ['Poverty rates vary from State to State', 'Price levels vary from State to State', 'Gross State Product varies from State to State', 'Quality of public distribution varies from State to State'],
    a: 'B',
    e: 'Poverty lines are adjusted for differences in the cost of living. States with higher prices require a higher income or consumption threshold to represent the same minimum standard of living.'
  },
  {
    n: 92,
    q: 'Atal Innovation Mission is set up under the',
    o: ['Department of Science and Technology', 'Ministry of Labour and Employment', 'NITI Aayog', 'Ministry of Skill Development and Entrepreneurship'],
    a: 'C',
    e: 'Atal Innovation Mission is a flagship initiative of NITI Aayog that promotes innovation and entrepreneurship through programmes such as Atal Tinkering Labs and Atal Incubation Centres.'
  },
  {
    n: 93,
    q: 'On 21 June, the Sun',
    o: ['Does not set below the horizon at the Arctic Circle', 'Does not set below the horizon at the Antarctic Circle', 'Shines vertically overhead at noon on the Equator', 'Shines vertically overhead at the Tropic of Capricorn'],
    a: 'A',
    e: 'Around 21 June, the Northern Hemisphere experiences the summer solstice. At the Arctic Circle, the Sun remains above the horizon for the full day; the Antarctic Circle experiences polar night.'
  },
  {
    n: 94,
    q: 'Why are dewdrops generally not formed on a cloudy night?',
    o: ['Clouds absorb the radiation released from the Earth’s surface', 'Clouds reflect back the Earth’s radiation', 'The Earth’s surface has a low temperature on cloudy nights', 'Clouds deflect the blowing wind to ground level'],
    a: 'B',
    e: 'Cloud cover absorbs and re-radiates outgoing longwave heat back toward the surface. This reduces night-time cooling, making it less likely that surfaces will fall to the dew point.'
  },
  {
    n: 95,
    q: 'Under which Schedule of the Constitution of India can the transfer of tribal land to private parties for mining be declared null and void?',
    o: ['Third Schedule', 'Fifth Schedule', 'Ninth Schedule', 'Twelfth Schedule'],
    a: 'B',
    e: 'The Fifth Schedule provides a framework for administration and protection of Scheduled Areas and Scheduled Tribes in several States. Laws and protections in these areas can restrict or invalidate transfers of tribal land to non-tribals.'
  },
  {
    n: 96,
    q: 'Which one of the following was the largest exporter of rice in the world over the five-year period referred to in the question?',
    o: ['China', 'India', 'Myanmar', 'Vietnam'],
    a: 'B',
    e: 'India has been the world’s leading rice exporter for many years, exporting both basmati and non-basmati rice. China is the largest producer in many years but consumes most of its production domestically.'
  },
  {
    n: 97,
    q: 'Tummalapalle in Andhra Pradesh has come onto the world map for which major deposit?',
    o: ['Uranium deposit', 'Tungsten deposit', 'Coal deposit', 'Bauxite deposit'],
    a: 'A',
    e: 'Tummalapalle in YSR Kadapa district of Andhra Pradesh is known for a major uranium deposit discovered by the Atomic Minerals Directorate for Exploration and Research.'
  },
  {
    n: 98,
    q: 'Through which of the following mountain ranges does the Konkan Railway pass?',
    o: ['Western Ghats', 'Eastern Ghats', 'Aravalli', 'Nilgiris'],
    a: 'A',
    e: 'The Konkan Railway runs along India’s western coast and crosses the rugged Sahyadri section of the Western Ghats through numerous tunnels and bridges.'
  },
  {
    n: 99,
    q: 'India’s Andaman and Nicobar Islands share maritime boundaries with which of the following?',
    o: ['Thailand', 'Thailand and Indonesia', 'Thailand, Sri Lanka and Indonesia', 'Thailand and Sri Lanka'],
    a: 'B',
    flag: true,
    e: 'Among the given choices, Thailand and Indonesia is the best answer. The islands lie near the maritime approaches to the Bay of Bengal and the eastern Indian Ocean.',
    note: 'The options are incomplete: the Andaman and Nicobar Islands also share a maritime boundary with Myanmar. Sri Lanka is not one of their maritime neighbours.'
  },
  {
    n: 100,
    q: 'The Andaman and Nicobar Islands are submerged parts of which mountain range?',
    o: ['Arakan Yoma', 'Pegu Yoma', 'Aksai Chin', 'Tien Shan'],
    a: 'A',
    e: 'The Andaman and Nicobar island chain forms the emergent or submerged continuation of the Arakan Yoma mountain system, which extends through western Myanmar and the Andaman Sea.'
  }
];

const answerKey = document.getElementById('answerKey');
const questionList = document.getElementById('questionList');

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderAnswerKey() {
  const fragment = document.createDocumentFragment();
  questions.forEach((item) => {
    const cell = createElement('div', 'key-cell');
    const number = createElement('span', 'key-number', String(item.n).padStart(2, '0'));
    const answer = createElement('span', 'key-answer', item.a);
    cell.append(number, answer);
    if (item.flag) cell.append(createElement('span', 'key-flag', '†'));
    fragment.append(cell);
  });
  answerKey.append(fragment);
}

function renderQuestion(item) {
  const card = createElement('article', 'question-card');
  card.id = `question-${item.n}`;

  const top = createElement('div', 'question-top');
  top.append(
    createElement('span', 'question-number', String(item.n).padStart(2, '0')),
    createElement('h3', 'question-text', item.q)
  );

  const options = createElement('div', 'options-grid');
  item.o.forEach((optionText, index) => {
    const option = createElement('div', 'option');
    option.append(
      createElement('span', 'option-label', `(${String.fromCharCode(65 + index)})`),
      createElement('span', 'option-text', optionText)
    );
    options.append(option);
  });

  const answerPanel = createElement('div', 'answer-panel');
  const answerLine = createElement('p', 'answer-line');
  answerLine.append(
    createElement('span', 'answer-tag', 'Answer  '),
    createElement('span', 'answer-value', `(${item.a}) ${item.a === '—' ? 'No valid listed option' : item.o[item.a.charCodeAt(0) - 65]}`)
  );
  const explanation = createElement('p', 'explanation', item.e);
  answerPanel.append(answerLine, explanation);

  if (item.note) {
    const note = createElement('p', 'editorial-note');
    const strong = createElement('strong', '', 'Editorial note: ');
    note.append(strong, document.createTextNode(item.note));
    answerPanel.append(note);
  }

  card.append(top, options, answerPanel);
  return card;
}

function renderQuestions() {
  const fragment = document.createDocumentFragment();
  questions.forEach((item) => fragment.append(renderQuestion(item)));
  questionList.append(fragment);
}

function setupPrintControls() {
  const toggle = document.getElementById('togglePrintMode');
  const printButton = document.getElementById('printButton');

  toggle.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('print-mode');
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.textContent = `Print layout: ${enabled ? 'On' : 'Off'}`;
  });

  printButton.addEventListener('click', () => window.print());
}

if (questions.length !== 100) {
  throw new Error(`Expected 100 questions, found ${questions.length}.`);
}

renderAnswerKey();
renderQuestions();
setupPrintControls();
