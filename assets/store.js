/* Store pages of Geosynthetics India. Your enquiry WhatsApp number, email and delivery days are in the block marked YOUR ENQUIRY DETAILS below. */
{
const G=i=>document.getElementById(i)||document.createElement('div');
/* ===== Edit the site here: update dates, add companies and applicators ===== */
const UPDATED="23 December 2026";
const CHECKED="14 December 2026";
const MAT=["Geotextile","Geogrid","Asphalt grid","Geocell","Geomembrane","GCL","Geocomposite","PVD","Geotube","Erosion mat","Gabion"];
const COMPANIES=[
 {n:"Saint-Gobain ADFORS",base:"France group; geogrid and geocomposite plant near Ahmedabad",m:["Geocell","Geotextile","Geomembrane","Geogrid","Geocomposite","Asphalt grid"],brands:"GridFix PP biaxial geogrid, GlasGrid asphalt grid"},
 {n:"Maccaferri India",base:"Italy group; Gurugram office",m:["Gabion","Geogrid","Geotextile","Erosion mat","Geocomposite","PVD"],brands:"Gabions, reinforced soil and erosion control systems",c:{mail:"info.in@maccaferri.com",web:"https://www.maccaferri.com/in",src:"maccaferri.com/in"}},
 {n:"Garware Technical Fibres",base:"India; Pune",m:["Geotextile","Geotube","Geocomposite","Erosion mat"],brands:"Woven and nonwoven geotextiles, geotubes, rockfall nets",c:{mail:"sales@garwarefibres.com",web:"https://www.garwarefibres.com/about-us",src:"garwarefibres.com"}},
 {n:"Flexituff (geosynthetics)",base:"India; Kolkata office",m:["Geotextile","Geogrid","Geocell","Erosion mat"],brands:"Flexicell geocells, geomats, gravity reinforced walls",c:{mail:"geosynthetics@flexituff.com",web:"https://flexituff.com/geosynthetics-projects/",src:"flexituff.com"}},
 {n:"Tensar (part of CMC)",base:"USA",m:["Geogrid","Asphalt grid"],brands:"InterAx and TriAx geogrids",c:{mail:"tensarinfo-in@cmc.com",web:"https://www.tensarcorp.com/where-to-buy/tensar-india",src:"tensarcorp.com India page"}},
 {n:"NAUE",base:"Germany",m:["Geogrid","GCL","Geomembrane","Geocomposite","Geotextile"],brands:"Secugrid geogrids, Bentofix GCLs",c:{mail:"info@naue.com",web:"https://www.naue.com/contact/",src:"naue.com; no India office listed"}},
 {n:"Presto Geosystems",base:"USA",m:["Geocell"],brands:"Geoweb geocells",c:{mail:"info@prestogeo.com",web:"https://prestogeo.com/",src:"prestogeo.com; India distributor via its site"}},
 {n:"Strata Geosystems",base:"India",m:["Geogrid","Geocell","Geocomposite"],brands:"StrataGrid, StrataWeb"},
 {n:"TechFab India",base:"India",m:["Geotextile","Geogrid","PVD","Geotube"],brands:"TechGrid, TechGeo"},
 {n:"Huesker",base:"Germany",m:["Geogrid","Asphalt grid","Geotextile","Geotube"],brands:"Fortrac, Basetrac, HaTelit"},
 {n:"Solmax (with GSE and TenCate)",base:"Canada",m:["Geomembrane","Geotextile","Geocomposite"],brands:"GSE geomembranes, Mirafi, Geolon"},
 {n:"Megaplast India",base:"India; Mumbai, plant in Daman",m:["Geomembrane"],brands:"HDPE and LLDPE geomembranes"}
];
const APPLICATORS=[
 {n:"Green Infrastructures Systems Pvt. Ltd. (GISPL)",w:"Design and installation of reinforced soil walls and steep slopes, soil nailing, embankment erosion protection, ground improvement",note:"Named in a Construction Facilitator industry article. Contact not yet checked on the company's own site."}
];
const LABS=[
 {n:"Bombay Textile Research Association (BTRA)",city:"Mumbai (Ghatkopar)",w:"Ministry of Textiles Centre of Excellence for geotextiles. Tests geotextiles, geogrids, geomembranes, geocomposites, GCLs, PVDs and gabions.",web:"https://www.btraindia.com/introduction/",src:"btraindia.com"},
 {n:"ATIRA",city:"Ahmedabad",w:"Index and performance tests: tensile, puncture, opening size, permeability, UV, creep, pullout, interface friction and in-plane flow, to ASTM and ISO.",web:"https://atira.in/geosynthetics/",src:"atira.in"},
 {n:"CSIR-Central Road Research Institute (CRRI)",city:"New Delhi",w:"Tensile, tear, puncture, creep, permittivity, transmissivity and opening size, plus pullout and connection strength rigs. Tests are booked through its site.",web:"https://crridom.gov.in/en/node/2570",src:"crridom.gov.in"}
];
const BODIES=[
 {n:"International Geosynthetics Society (IGS)",w:"The worldwide society for geosynthetics. It runs the International Conference on Geosynthetics and the GeoAsia conferences.",web:"https://www.geosyntheticssociety.org/"},
 {n:"IGS India (CIGSI)",w:"Indian chapter of IGS since 1988, hosted by the Central Board of Irrigation and Power in New Delhi. Runs seminars, workshops and training.",web:"https://cbip.org/cigsi/cigsi.html"},
 {n:"Indian Roads Congress (IRC)",w:"Issues the road guidelines used for geosynthetics, including IRC:SP:59, IRC:113 and IRC:SP:102.",web:"https://www.irc.nic.in/"},
 {n:"BIS TXD 30 Geosynthetics Sectional Committee",w:"The Bureau of Indian Standards committee that drafts IS product and test standards for geosynthetics.",web:"https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/dgdashboard/committee_sso/composition/75/2"},
 {n:"Indian Geotechnical Society",w:"Society of geotechnical engineers in India. Holds the Indian Geotechnical Conference each December.",web:"https://www.igs.org.in/"}
];
const EVENTS=[
 {n:"Indian Geotechnical Conference (IGC 2026)",when:"December 2026; check the IGS events page for the venue and dates",past:false,w:"Annual national conference of the Indian Geotechnical Society, with ground improvement and reinforced soil sessions.",web:"https://www.igs.org.in/event"},
 {n:"Techtextil India 2027",when:"8 to 10 December 2027, Mumbai",past:false,w:"Trade fair for technical textiles and nonwovens, with an industry conference.",web:"https://techtextil-india.in.messefrankfurt.com/mumbai/en.html"},
 {n:"GeoAsia9, 9th Asian Regional Conference on Geosynthetics",when:"13 to 16 November 2029, Ahmedabad",past:false,w:"Hosted by IGS India at the Mahatma Mandir Convention and Exhibition Centre.",web:"https://members.geosyntheticssociety.org/news/events-news/24/24-IGS-India-To-Host-GeoAsia"},
 {n:"IGS India workshops and seminars",when:"Through the year",past:false,w:"Short courses with partners such as CSIR-CRRI and the IITs, on pavements, walls, coastal protection and carbon footprint.",web:"https://cbip.org/cigsi/activities.html"},
 {n:"85th IRC Annual Session",when:"Held 19 to 22 November 2026, Hyderabad",past:true,w:"The Indian Roads Congress meets every year, usually in November. The next session's dates are not announced yet.",web:"https://www.irc.nic.in/"},
 {n:"13th International Conference on Geosynthetics (13ICG)",when:"Held 13 to 17 September 2026, Montreal",past:true,w:"The IGS world conference, held every four years.",web:"https://www.13icg-montreal.org/"}
];
/* ===== YOUR ENQUIRY DETAILS: fill these in =====
   ENQUIRY_WHATSAPP: the WhatsApp number that gets enquiries. Country code and number, digits only, e.g. "91" followed by the 10-digit mobile.
   ENQUIRY_EMAIL: the email address that gets enquiries.
   Both are empty for now, so the Send buttons and the callback form stay switched off until you fill them in.
   The same number and email also switch on the "Request a callback" form. */
const ENQUIRY_WHATSAPP="";
const ENQUIRY_EMAIL="";
/* DELIVERY_DAYS: usual delivery time in days for each material, counted from the order date.
   Write a range like "7-10" or a single number like "12". Leave "" where you have no figure;
   the form then says "We will confirm the delivery date with your quote." */
const DELIVERY_DAYS={
 "Geotextile":"",
 "Geogrid":"",
 "Asphalt grid":"",
 "Geocell":"",
 "Geomembrane":"",
 "GCL":"",
 "Geocomposite":"",
 "PVD":"",
 "Geotube":"",
 "Erosion mat":"",
 "Gabion":""
};
/* ===== End of your enquiry details ===== */
const CALLBACK_EMAIL=ENQUIRY_EMAIL;
const CALLBACK_WHATSAPP=ENQUIRY_WHATSAPP;
const SLIDES=[
 {tag:"Project",h:"102.8 m reinforced earth structure at Tindharia",p:"Landslide restoration on NH-110 on the Siliguri–Darjeeling road, built with polyester geostrap reinforcement. The builder calls it the world's tallest Reinforced Earth structure.",web:"https://indianinfrastructure.com/2021/05/17/terre-armee-indias-engineering-and-sustainable-technology-builds-the-worlds-tallest-reinforced-earth-structure/",src:"Indian Infrastructure"},
 {tag:"Project",h:"Delhi–Mumbai Expressway",p:"About 2 million sq m of uniaxial geogrid for reinforced soil walls and about 1.8 million sq m of geocells for slope protection, by one supplier's account.",web:"https://business-standard.com/content/press-releases-ani/strata-global-makes-strides-in-sustainable-infrastructure-with-major-milestones-on-delhi-mumbai-expressway-124062000425_1.html",src:"Strata press release"},
 {tag:"Project",h:"Sanriku Railway rebuilt after the 2011 tsunami",p:"Japan replaced washed-away bridges and viaducts with geosynthetic-reinforced soil embankments and GRS integral bridges, designed to resist both earthquake and tsunami.",web:"https://www.jstage.jst.go.jp/article/journalofjsce/5/1/5_10/_article/-char/en",src:"Shindo and Tatsuoka, Journal of JSCE, 2017"},
 {tag:"News",h:"IGS award for Prof Madhavi Latha, IISc",p:"Presented at 13ICG in Montreal on 15 September 2026 for inventing the Geocell Anchor Cage.",web:"https://www.iisc.ac.in/events/prof-madhavi-latha-receives-international-geosynthetics-society-award/",src:"IISc"},
 {tag:"Sample slot",ph:true,h:"LinkedIn post",p:"This slot is a placeholder for a LinkedIn post about geosynthetics. Add the post's link and a one-line summary here."},
 {tag:"Sample slot",ph:true,h:"LinkedIn post",p:"This slot is a placeholder for a second LinkedIn post. Add the post's link and a one-line summary here."}
];
const PROFS=[
 {n:"Prof J.P. Giroud",w:"Engineering consultant, France and USA",c:"Coined the terms geotextile and geomembrane, and co-developed the Giroud–Han method for unpaved roads used across the world.",q:"Geosynthetics are therefore here to stay.",qs:"Giroud, 2000, Eurogeo 2 lecture",web:"https://giroud.geoengineer.org/interviews-and-citations/excerpts",src:"giroud.geoengineer.org"},
 {n:"Prof Robert M. Koerner",w:"Drexel University, USA",c:"Founded the Geosynthetic Research Institute in 1986, now the Geosynthetic Institute, and wrote Designing with Geosynthetics, now in its sixth edition.",web:"https://geosyntheticsmagazine.com/2020/02/01/in-memoriam-robert-m-koerner/",src:"Geosynthetics magazine"},
 {n:"Prof G. Venkatappa Rao",w:"IIT Delhi, 1975 to 2007",c:"Set up India's first geosynthetic engineering laboratory at IIT Delhi, led IGS India for two terms, and championed jute and coir geotextiles.",web:"https://igrip.iitgn.ac.in/wp-content/uploads/2019/08/g-v-rao-bio.pdf",src:"IIT Gandhinagar profile"},
 {n:"Prof Madhavi Latha",w:"Indian Institute of Science, Bengaluru",c:"Invented the Geocell Anchor Cage, which won an IGS award in 2026.",web:"https://www.iisc.ac.in/events/prof-madhavi-latha-receives-international-geosynthetics-society-award/",src:"IISc"},
 {n:"Prof Jorge Zornberg",w:"University of Texas at Austin, USA",c:"Led a 2024 study that put numbers on the carbon saved by geosynthetics in roads, from 12% to 50% depending on the use.",web:"https://sites.utexas.edu/zornberg/files/2025/04/Zornberg_Subramanian_Roodi_Yalcin_Kumar_2024.pdf",src:"Zornberg and others, 2024"}
];
const TRENDS=[
 {n:"Climate resilience",w:"How geosynthetics cope with floods, drought, freeze-thaw, expansive soils and thawing permafrost.",web:"https://geosyntheticsmagazine.com/2026/08/26/ongoing-research-in-geosynthetics-is-vital-for-modern-infrastructure/"},
 {n:"Recycled and bio-based polymers",w:"Strength, durability and long-term behaviour of geosynthetics made from recycled plastics and bio-based material.",web:"https://geosyntheticsmagazine.com/2026/08/26/ongoing-research-in-geosynthetics-is-vital-for-modern-infrastructure/"},
 {n:"Smart, sensor-enabled geosynthetics",w:"Fibre-optic, conductive and MEMS sensors built into the material to monitor strain, moisture and movement.",web:"https://mdpi.com/2071-1050/15/12/9258"},
 {n:"Carbon footprint and life cycle assessment",w:"Putting embodied carbon into highway design. IGS India and CSIR-CRRI held a national workshop on this in December 2025.",web:"https://crridom.gov.in/en/node/2513"}
];
const CONSULTANTS=[
 {n:"Sample Pavement Design Consultant",city:"Sample city",m:["Geogrid","Asphalt grid","Geocell"],w:"Geosynthetic-reinforced flexible pavements to IRC:SP:59, base reduction and overlay crack control."},
 {n:"Sample Ground Improvement Consultant",city:"Sample city",m:["PVD","Geotextile","Geogrid"],w:"PVD spacing and staged construction for embankments on soft clay to IRC:113, with settlement monitoring plans."},
 {n:"Sample RE Wall Consultant",city:"Sample city",m:["Geogrid","Geocomposite"],w:"Reinforced soil walls and steep slopes to IRC:SP:102 and FHWA, external and internal stability with drainage details."}
];
const SAVE_CO2=[["Stabilising soft subgrades","45.9%"],["Reducing moisture in structural layers","50.1%"],["Reducing layer intermixing","38.1%"],["Slowing reflective cracking in overlays","32.4%"],["Expansive clay subgrades","23.9%"],["Stabilising aggregate layers","11.6%"]];
/* ===== CASE STUDIES: one per material. k = material, t = project, pl = place, big = headline figure,
   a = problem, b = what was used, c = result, by = who reported it, s = sources [name, link].
   Add photo:{src:"img/file.jpg",alt:"what it shows",by:"photographer",lic:"licence or permission"} to show a project photo. ===== */
const CASES=[
 {k:"Geotextile",t:"Navi Mumbai Coastal Road",pl:"Maharashtra",big:"800 kN/m geotextile",a:"An embankment about 4.5 m high had to cross soft clay up to 9 m deep. About 1.7 m of settlement was expected, and 90% of it would have taken about 20 years.",b:"High-strength woven polyester geotextile over a drainage blanket, with vertical drains at 1 m spacing.",c:"The soil consolidated within the planned time, and the embankment showed no signs of distress.",by:"Supplier's account",s:[["Solmax case study","https://solmax.com/au/en/case-studies/enhancing-embankment-stability-on-soft-soil-for-navi-mumbai-coastal-road"]]},
 {k:"Geogrid",t:"Pakyong Airport",pl:"Sikkim",big:"Slopes up to 74 m high",a:"The runway sits on a steep Himalayan hillside with heavy rain and high earthquake risk, so the valley side had to be built up.",b:"Reinforced soil slopes with high-strength geogrid at 1.6 to 2 m centres, with gabion-type and planted facing units.",c:"Ground Engineering magazine named it International Project of the Year in 2012. The airport opened in 2018.",by:"Trade press",s:[["GeoPrac","https://geoprac.net/2012/07/maccaferri-wins-international-ground-engineering-award/"],["Geosynthetica","https://geosynthetica.com/?p=32986"]]},
 {k:"Asphalt grid",t:"Chennai–Bengaluru Highway",pl:"Vellore and Tirupattur districts, Tamil Nadu",big:"3.2 km NHAI trial",a:"Stretches of the highway between Walajah and Krishnagiri had cracked, and old cracks tend to come back through a new surface.",b:"A glass-fibre grid about 0.25 mm thick over the cracked stretches, covered with a fresh 40 mm bitumen layer.",c:"Still a trial. In July 2025 NHAI said it would monitor the road for one to two years before wider use. No results had been reported at that time.",by:"News report",s:[["Construction World","https://www.constructionworld.in/transport-infrastructure/highways-and-roads-infrastructure/nhai-trials-glasgrid-tech-to-strengthen-chennai-bengaluru-highway/76621"]]},
 {k:"Geocell",t:"Major District Road 31",pl:"Sinnar, Nashik, Maharashtra",big:"Built on CBR 2.8% soil",a:"Black cotton soil here swells in the monsoon and shrinks when dry, with a wet CBR of only 2.8%. The road was planned for 5 million standard axles.",b:"Geocell panels over a sand layer, filled with granular sub-base and compacted with a 25 mm cover.",c:"The supplier reports a smoother ride and savings in material, time and maintenance, but gives no figures.",by:"Supplier's account",s:[["Roads & Bridges, 2017","https://www.roadsbridges.com/asphalt/erosion-control-and-soil-stabilization/article/10707628/strata-systems-inc-rebuilding-a-major-road-in-india-with-a-geocell-flexible-pavement"]]},
 {k:"Geomembrane",t:"Kadamparai Dam",pl:"Tamil Nadu",big:"Leakage cut from 30,000 to 100 litres a minute",a:"This 67 m high masonry dam leaked heavily, and its power station could not use the full reservoir. The owner put the leakage at about 30,000 litres a minute.",b:"17,300 sq m of 2.5 mm PVC geomembrane, bonded to a geotextile and fixed to the upstream face in 16 weeks.",c:"Leakage fell to about 100 litres a minute and was still near that level in 2018–19. The reservoir can be filled fully again.",by:"Conference paper",s:[["ICOLD symposium paper, CBIP","https://cbip.org/ISRM-2022/ICOLD2021/Data/Themes/4-Advances%20in%20the%20Rehabilitation%20of%20Dams%20and%20Appurtenant%20Works/4-87%20INCOLD%202020.pdf"]]},
 {k:"GCL",t:"Hindustan Zinc slurry pond",pl:"Visakhapatnam, Andhra Pradesh",big:"55,705 sq m pond closed",a:"An industrial slurry pond had to be closed, but the slurry surface was too soft to build on.",b:"Woven geotextile to stabilise the surface, then a cover of 6 mm GCL, 1.5 mm HDPE geomembrane, a drainage geocomposite and 600 mm of planted soil.",c:"Closed in 2015. The authors say the pond worked smoothly in service. They give no monitoring figures.",by:"Conference paper",s:[["11th International Conference on Geosynthetics, 2018","https://library.geosyntheticssociety.org/wp-content/uploads/resources/proceedings/122021/CS1-07.pdf"]]},
 {k:"Geocomposite",t:"Surat Metro, Dream City depot",pl:"Gujarat",big:"600 mm stone layer replaced",a:"The specification asked for a 600 mm drainage layer, but boulders were hard to get because of urban growth and environmental limits.",b:"An RDSO-compliant drainage geocomposite in place of the usual filter stone.",c:"The job no longer needed boulders, which had put its time and cost at risk.",by:"Supplier's account",s:[["Maccaferri India, 2025","https://www.maccaferri.com/in/news/drainage-management-using-macdrain-at-surat-metro-line-india/"]]},
 {k:"PVD",t:"JNPT Terminal 4",pl:"Navi Mumbai, Maharashtra",big:"95% consolidation in 75 to 120 days",a:"About 100 hectares had to be reclaimed from the sea for a container yard, over 4 to 22 m of very soft marine clay.",b:"Vertical drains in a triangular pattern at 1.0 m and 1.2 m spacing, with fill added in stages as a preload.",c:"The paper gives 1.0 to 2.5 m of settlement. The 75 to 120 days is for drains at 1.0 m spacing.",by:"Conference paper",s:[["Indian Geotechnical Conference 2020 keynote","https://igs.org.in/storage/conference-sub-section/Keynote14-150523060903.pdf"]]},
 {k:"Geotube",t:"Pentha sea wall",pl:"Kendrapara, Odisha",big:"505 m sea wall",a:"The sea overran the old embankment and threatened Pentha village and the farmland behind it.",b:"A sea wall with three tiers of geotextile tubes as its core, along with gabion boxes. IIT Madras was the design consultant.",c:"Completed in 2016. Cyclone Montha later damaged part of it, and gabion repairs were ordered. Officials say the wall still holds against the waves.",by:"News reports",s:[["India Education Diary","https://indiaeducationdiary.in/?p=37483"],["The Statesman","https://www.thestatesman.com/india/portions-of-geo-synthetic-sea-wall-in-odisha-damaged-by-advancing-sea-1503506256.html"]]},
 {k:"Erosion mat",t:"Iron ore mine dump slopes",pl:"Maharashtra",big:"21 plant species, studied for 12 years",a:"Slopes of loose mine waste erode easily and are hard to plant.",b:"Biodegradable jute geotextile on the slopes, planted with 21 species including acacia, casuarina and fruit trees.",c:"The study reports a moderate rise in plant diversity. The jute breaks down in one to two years while it supports the new plants.",by:"Published study",s:[["International Journal of Phytoremediation, 2025","https://pubmed.ncbi.nlm.nih.gov/40375497/"]]},
 {k:"Gabion",t:"Vennar river bank",pl:"Thanjavur, Tamil Nadu",big:"500 m on each bank",a:"The Public Works Department had to protect the river bank and stop erosion of the river bed.",b:"A gabion wall 4.5 m high, with a mattress apron 0.3 m thick and 4 m wide to guard against scour.",c:"The work was built along 500 m on each bank. The supplier gives no later monitoring figures.",by:"Supplier's account",s:[["Maccaferri India","https://www.maccaferri.com/in/success-stories/bank-protection-for-vennar-river/"]]}
];
/* ===== PRODUCT PHOTOS: shown at the top of each material card. Use your own photos or ones you have permission for.
   Example: "Geogrid":{src:"img/geogrid.jpg",alt:"PP biaxial geogrid being rolled out on a road base",by:"Photographer",lic:"licence or permission"} ===== */
const PHOTOS={};
/* ===== End of editable data ===== */
const F=["Separation","Filtration","Drainage","Reinforcement","Containment","Protection","Erosion control"];
const M=[
 {n:"Geotextile",f:[0,1,2,5],p:"Woven PP or PET tapes; needle-punched nonwoven PP or PET",u:"Separation under roads and rail, filters around drains, basal stabilisation, liner protection, geobags",t:"ASTM D4595, D4632, D4751, D4491; ISO 10319, 12236; IS 13162",k:"Geotextile"},
 {n:"Geogrid",f:[3],p:"PP biaxial, HDPE uniaxial, coated PET or triaxial",u:"Base reinforcement, reinforced soil walls and slopes, basal embankments, working platforms",t:"ASTM D6637, ISO 10319, creep to ISO 13431; IS 17371, IS 17373",k:"Geogrid"},
 {n:"Asphalt interlayer grid",f:[3,5],p:"Glass fibre or PET grid, often with a bonded fleece",u:"Slowing reflective cracking in overlays and new asphalt",t:"Tensile at low strain, bond to tack coat",k:"Asphalt grid"},
 {n:"Geocell",f:[3,6],p:"Perforated, textured HDPE strips welded into a honeycomb",u:"Load support over weak subgrade, industrial yards, slope and channel erosion cover",t:"Strip tensile and seam peel strength; IS 17483 Parts 1 and 2",k:"Geocell"},
 {n:"Geomembrane",f:[4],p:"HDPE, LLDPE, PVC or bituminous sheet, welded on site",u:"Ponds, reservoirs, canals, effluent lagoons, landfill liners and caps",t:"ASTM D6693 tensile, D5199 thickness, D5397 stress crack",k:"Geomembrane"},
 {n:"Geosynthetic clay liner",f:[4],p:"Sodium bentonite between two geotextiles",u:"Composite liners under geomembranes, landfill caps, secondary containment",t:"Swell index, fluid loss, peel strength",k:"GCL"},
 {n:"Drainage geocomposite",f:[2,1],p:"HDPE geonet or cuspated core with nonwoven geotextile filter",u:"Drainage blankets over soft soil, wall backdrains, landfill drainage layers",t:"In-plane flow under load, ASTM D4716 and ISO 12958",k:"Geocomposite"},
 {n:"Prefabricated vertical drain",f:[2],p:"Grooved PP core in a nonwoven sleeve",u:"Speeding up consolidation of soft clay under embankments and ports",t:"Discharge capacity, filter opening size",k:"PVD"},
 {n:"Geotube and geobag",f:[6,5],p:"High-strength woven PP or PET, filled with sand or slurry",u:"Coastal and river bank protection, breakwaters, sludge dewatering",t:"Seam strength, wide-width tensile, UV resistance",k:"Geotube"},
 {n:"Erosion control mat",f:[6],p:"Jute, coir or polymer 3D mats; turf reinforcement mats",u:"Holding seed and topsoil on cut slopes until vegetation takes",t:"Mass per unit area, open area, tensile",k:"Erosion mat"},
 {n:"Gabion",f:[3,6],p:"Double-twisted coated steel wire mesh filled with stone",u:"Retaining walls, river training, scour protection, often paired with geotextile filters",t:"Wire coating and mesh tensile",k:"Gabion"}
];
const K=[
 {h:"India: IRC and MoRTH",l:[["IRC:37-2018","Design of flexible pavements, used with the IITPAVE analysis program"],["IRC:SP:59-2019","Geosynthetics in road pavements and associated works"],["IRC:113-2013","Geosynthetic reinforced embankments on weak foundations"],["IRC:SP:102-2014","Design and construction of reinforced soil walls"],["MoRTH Section 700","Geosynthetics in the Specifications for Road and Bridge Works"]]},
 {h:"India: BIS product standards",l:[["IS 17371:2020","Geogrids for flexible pavements"],["IS 17372:2020","Geostrips for reinforced retaining structures"],["IS 17373:2020","Geogrids for reinforced soil retaining structures"],["IS 17483 Parts 1 and 2","HDPE geocells for load bearing and slope erosion protection"],["IS 13162 series","Methods of test for geotextiles"]]},
 {h:"USA: FHWA, AASHTO, ASTM",l:[["FHWA-NHI-07-092","Geosynthetic design and construction guidelines"],["FHWA-NHI-10-024 and 025","MSE walls and reinforced soil slopes, Volumes I and II"],["AASHTO M 288","Geotextile specification with survivability classes"],["ASTM D4595, D4632, D6637","Tensile tests for geotextiles and geogrids"]]},
 {h:"International and Europe",l:[["ISO 10318-1:2026","Geosynthetics vocabulary"],["ISO 10319, 12236, 12956, 11058","Tensile, puncture, opening size, permeability"],["ISO/TR 20432","Long-term strength of reinforcement"],["BS 8006-1","Code of practice for reinforced soils and fills"]]}
];
const D=[
 {h:"Filtration and drainage",p:"Retention, permeability and clogging checks: the opening size must hold back the fines while passing water freely.",e:["O95 ≤ B × D85","k_geotextile ≥ 10 × k_soil"]},
 {h:"Separation and survivability",p:"Pick the AASHTO M 288 class from subgrade strength and construction loading, then check grab strength, puncture and tear."},
 {h:"Unpaved roads and platforms",p:"The Giroud and Han method gives aggregate thickness with and without geogrid from subgrade CBR, wheel load and allowable rut depth."},
 {h:"Paved roads",p:"IRC:SP:59-2019 credits the geogrid through a layer coefficient ratio or a modulus improvement factor on the base layer, using values from trials on the actual product.",e:["SN = a1·D1 + a2·D2·LCR + a3·D3"]},
 {h:"Reinforced walls and slopes",p:"Check external stability (sliding, overturning, bearing) and internal stability (rupture and pullout) layer by layer, as in FHWA-NHI-10-024 and IRC:SP:102-2014.",e:["T_allow = T_ult / (RF_cr × RF_id × RF_d)"]},
 {h:"Embankments on soft soil",p:"IRC:113-2013 and BS 8006-1 cover basal reinforcement against rotational failure, lateral sliding and excess strain, often with vertical drains and staged filling."},
 {h:"Landfill and pond liners",p:"Design the composite liner, the protection geotextile against puncture by drainage stone, and interface shear on side slopes."}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const safe=u=>/^https:\/\//.test(u)?esc(u):'';
/* case studies and photos */
const cid=k=>'case-'+k.toLowerCase().replace(/\s+/g,'-');
const pic=p=>p&&p.src?`<figure class="pic"><img src="${esc(p.src)}" alt="${esc(p.alt||'')}" loading="lazy">${p.by||p.lic?`<figcaption>Photo: ${esc([p.by,p.lic].filter(Boolean).join(', '))}</figcaption>`:''}</figure>`:'';
const caseOf=k=>{const c=CASES.find(x=>x.k===k);return c?`<dt>Real project</dt><dd><a href="#${cid(k)}">${esc(c.t)}</a></dd>`:''};
G('csg').innerHTML=CASES.map(c=>`<article class="cs" id="${cid(c.k)}">${pic(c.photo)}<div class="in"><div class="tg"><span>${esc(c.k)}</span></div><div class="big">${esc(c.big)}</div><h3>${esc(c.t)}</h3><div class="pl">${esc(c.pl)}</div><dl><dt>Problem</dt><dd>${esc(c.a)}</dd><dt>Used</dt><dd>${esc(c.b)}</dd><dt>Result</dt><dd>${esc(c.c)}</dd></dl><div class="src"><b>${esc(c.by)}.</b> Source: ${c.s.map(x=>`<a href="${safe(x[1])}" rel="noopener">${esc(x[0])}</a>`).join(', ')}</div><a class="qt" href="#buy" data-quote="${esc(c.k)}">Get a quote</a></div></article>`).join('');
let mat="All",q="";
try{const s=localStorage.getItem('gsiMat');if(s)mat=s}catch(e){}
const figs=G('figs');
figs.innerHTML=`<div><b>${M.length}</b>materials</div><div><b>${COMPANIES.length}</b>manufacturers</div><div><b>${COMPANIES.filter(c=>c.c).length}</b>with checked contacts</div><div><b>${LABS.length}</b>testing labs</div>`;
G('mats').innerHTML=M.map(m=>`<article class="m">${pic(PHOTOS[m.k])}<h3>${esc(m.n)}</h3><div class="tg">${m.f.map(x=>`<span>${F[x]}</span>`).join('')}</div><dl><dt>Made of</dt><dd>${esc(m.p)}</dd><dt>Used for</dt><dd>${esc(m.u)}</dd><dt>Key tests</dt><dd>${esc(m.t)}</dd><dt>Suppliers</dt><dd><a href="#makers" data-mat="${esc(m.k)}">${COMPANIES.filter(c=>c.m.includes(m.k)).length} listed</a></dd>${caseOf(m.k)}</dl><a class="qt" href="#buy" data-quote="${esc(m.k)}">Get a quote</a></article>`).join('');
const chips=G('chips');
chips.innerHTML=["All",...MAT].map((x,i)=>`<button type="button" id="c${i}" data-m="${esc(x)}">${esc(x)}</button>`).join('');
const card=c=>{const k=c.c;const mail=k&&k.mail?`mailto:${encodeURIComponent(k.mail).replace(/%40/g,'@')}?subject=${encodeURIComponent('Enquiry from Geosynthetics India')}`:'';return `<article class="li"><div><h3>${esc(c.n)}${k?'<span class="ok">Verified contact</span>':''}</h3><div class="city">${esc(c.base)}</div><div class="tg" style="margin-top:10px">${c.m.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="pr"><b>Products:</b> ${esc(c.brands)}</div>${k?`<div class="src">Contact from ${esc(k.src)}, checked ${esc(CHECKED)}</div>`:''}</div><div class="acts">${mail?`<a class="pri" href="${esc(mail)}">Send enquiry</a>`:''}${k&&k.web?`<a class="${mail?'sec':'pri'}" href="${safe(k.web)}" rel="noopener">Contact supplier</a>`:''}${k?'':'<span class="none">Contact not yet confirmed on the company\'s own site</span>'}</div></article>`};
const draw=()=>{
 chips.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mat));
 const t=q.trim().toLowerCase();
 const list=COMPANIES.filter(c=>(mat==="All"||c.m.includes(mat))&&(!t||(c.n+' '+c.m.join(' ')+' '+c.brands).toLowerCase().includes(t)));
 G('cnt').textContent=`Showing ${list.length} of ${COMPANIES.length} suppliers`+(mat==='All'?'':` for ${mat}`);
 G('cos').innerHTML=list.length?list.map(card).join(''):`<p class="empty">No company matches yet. Try another material or clear the search.</p>`;
};
chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mat=b.dataset.m;try{localStorage.setItem('gsiMat',mat)}catch(e){}draw()});
G('mats').addEventListener('click',e=>{const a=e.target.closest('a[data-mat]');if(a){mat=a.dataset.mat;q='';G('q').value='';draw()}});
const qi=G('q');
qi.addEventListener('input',()=>{q=qi.value;mat="All";draw()});
draw();
G('aps').innerHTML=APPLICATORS.map(a=>`<article class="m" style="margin-top:12px"><h3>${esc(a.n)}</h3><p style="margin:0">${esc(a.w)}</p><p class="note" style="margin:0">${esc(a.note)}</p></article>`).join('');
G('lb').innerHTML=LABS.map(l=>`<article class="m"><h3>${esc(l.n)}</h3><div style="color:var(--mute);font-size:15px">${esc(l.city)}</div><p style="margin:0">${esc(l.w)}</p><div class="acts" style="flex-direction:row;min-width:0;margin-top:auto"><a class="sec" href="${safe(l.web)}" rel="noopener">Lab's testing page</a></div></article>`).join('');
const row=x=>`<li><b><a href="${safe(x.web)}" rel="noopener">${esc(x.n)}</a></b>${x.when?`<span class="meta${x.past?' past':''}">${esc(x.when)}</span>`:''}<p>${esc(x.w)}</p></li>`;
G('bd').innerHTML=BODIES.map(row).join('');
G('ev').innerHTML=EVENTS.map(row).join('');
G('cd').innerHTML=K.map(g=>`<div><h3>${esc(g.h)}</h3><ul>${g.l.map(x=>`<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul></div>`).join('');
G('ds').innerHTML=D.map(d=>`<div class="d"><h3>${esc(d.h)}</h3><div><p>${esc(d.p)}</p>${(d.e||[]).map(x=>`<div class="eq">${esc(x)}</div>`).join(' ')}</div></div>`).join('');
/* function matrix */
G('mx').innerHTML=`<thead><tr><th scope="col">Material</th>${F.map(f=>`<th scope="col">${esc(f)}</th>`).join('')}</tr></thead><tbody>${M.map(m=>`<tr><th scope="row" style="font-weight:600">${esc(m.n)}</th>${F.map((f,i)=>{const at=m.f.indexOf(i);return `<td>${at===0?'<span class="y" aria-label="Main function">●</span>':at>0?'<span class="s" aria-label="Also used for">○</span>':'<span aria-label="Not used">·</span>'}</td>`}).join('')}</tr>`).join('')}</tbody><caption>● main function &nbsp; ○ also used for</caption>`;
/* carousel */
{const car=G('car'),dots=G('dots');let i=0,timer=null;const red=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
car.innerHTML=SLIDES.map((x,k)=>`<div class="sl" role="group" aria-roledescription="slide" aria-label="${k+1} of ${SLIDES.length}"><span class="tag${x.ph?' ph':''}">${esc(x.tag)}</span><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p>${x.web?`<p><a href="${safe(x.web)}" rel="noopener">Read more</a> <span style="opacity:.8">· ${esc(x.src)}</span></p>`:''}</div>`).join('');
dots.innerHTML=SLIDES.map((x,k)=>`<button type="button" aria-label="Show slide ${k+1}">${k+1}</button>`).join('');
const sls=car.querySelectorAll('.sl'),db=dots.querySelectorAll('button');
const show=k=>{i=(k+SLIDES.length)%SLIDES.length;sls.forEach((e,n)=>e.classList.toggle('on',n===i));db.forEach((e,n)=>e.setAttribute('aria-current',n===i))};
const play=G('play');
const start=()=>{stop();timer=setInterval(()=>show(i+1),6000);play.textContent='Pause';play.setAttribute('aria-label','Pause slides')};
const stop=()=>{if(timer)clearInterval(timer);timer=null;play.textContent='Play';play.setAttribute('aria-label','Play slides')};
G('prev').addEventListener('click',()=>{show(i-1);stop()});
G('next').addEventListener('click',()=>{show(i+1);stop()});
dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b){show([...db].indexOf(b));stop()}});
play.addEventListener('click',()=>timer?stop():start());
car.addEventListener('mouseenter',()=>{if(timer){clearInterval(timer);timer='h'}});
car.addEventListener('mouseleave',()=>{if(timer==='h')start()});
show(0);if(!red)start();else stop();}
/* research, sustainability, consultants */
G('profs').innerHTML=PROFS.map(x=>`<article class="m prof"><h3>${esc(x.n)}</h3><div style="color:var(--mute);font-size:15px">${esc(x.w)}</div><p style="margin:0">${esc(x.c)}</p>${x.q?`<blockquote>“${esc(x.q)}”<div style="font-style:normal;font-size:13px;color:var(--mute);margin-top:4px">${esc(x.qs)}</div></blockquote>`:''}<div class="src">Source: <a href="${safe(x.web)}" rel="noopener">${esc(x.src)}</a></div></article>`).join('');
G('rt').innerHTML=TRENDS.map(x=>`<li><b><a href="${safe(x.web)}" rel="noopener">${esc(x.n)}</a></b><p>${esc(x.w)}</p></li>`).join('');
G('sxt').innerHTML=`<tbody>${SAVE_CO2.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${esc(r[1])}</td></tr>`).join('')}</tbody>`;
G('cons').innerHTML=CONSULTANTS.map(x=>`<article class="m"><span class="samp">Sample listing</span><h3>${esc(x.n)}</h3><div style="color:var(--mute);font-size:15px">${esc(x.city)}</div><div class="tg">${x.m.map(t=>`<span>${esc(t)}</span>`).join('')}</div><p style="margin:0">${esc(x.w)}</p></article>`).join('')+`<article class="m"><h3>Are you a geosynthetics designer?</h3><p style="margin:0">Consultants who design pavements, PVD schemes or RE walls can be listed free. Send your firm's name, city, the designs you do and your website's contact page.</p></article>`;
/* callback form */
{const f=G('cbf'),msg=G('cbmsg'),btn=G('cbbtn');
G('cbmat').innerHTML=['Not sure yet',...MAT].map(x=>`<option>${esc(x)}</option>`).join('');
const ready=CALLBACK_EMAIL||CALLBACK_WHATSAPP;
if(!ready){btn.disabled=true;msg.textContent='Callback requests open soon.'}
f.addEventListener('submit',e=>{e.preventDefault();if(!ready)return;const d=Object.fromEntries(new FormData(f));
 if(!String(d.name||'').trim()||!/^[+\d][\d\s-]{7,}$/.test(String(d.phone||'').trim())){msg.textContent='Please add your name and a phone number.';return}
 const body=`Callback request from Geosynthetics India\nName: ${d.name}\nPhone: ${d.phone}\nCity: ${d.city||''}\nMaterial: ${d.mat||''}\nProject and quantity: ${d.qty||''}\nNotes: ${d.msg||''}`;
 const url=CALLBACK_WHATSAPP?`https://wa.me/${String(CALLBACK_WHATSAPP).replace(/\D/g,'')}?text=${encodeURIComponent(body)}`:`mailto:${CALLBACK_EMAIL}?subject=${encodeURIComponent('Callback request: '+(d.mat||''))}&body=${encodeURIComponent(body)}`;
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.hidden=true;document.body.appendChild(a);a.click();a.remove();
 msg.innerHTML=(CALLBACK_WHATSAPP?'WhatsApp should open in a new tab with your request written out. It reaches us only when you press send there. ':'Your email app should open with your request written out. It reaches us only when you press send there. ')+`If nothing opened, <a href="${esc(url)}" target="_blank" rel="noopener">tap here to open ${CALLBACK_WHATSAPP?'WhatsApp':'your email app'}</a>.`});}
/* buy geosynthetics enquiry form */
document.querySelectorAll('#bqf [name]:not([id]),#cbf [name]:not([id])').forEach((e,k)=>{e.id='f-'+e.form.id+'-'+e.name+(e.type==='checkbox'?'-'+k:'')});
{const f=G('bqf'),sel=G('bqmat'),eta=G('bqeta'),msg=G('bqmsg'),out=G('bqout');
const NS='Not sure, please suggest';
sel.innerHTML='<option value="">Choose a material</option>'+[...MAT,NS].map(x=>`<option>${esc(x)}</option>`).join('');
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
G('bqneed').min=iso(today());
const days=m=>{const v=String((DELIVERY_DAYS||{})[m]||'').trim();let x=v.match(/^(\d+)\s*(?:-|to|–)\s*(\d+)$/);if(x){const a=+x[1],b=+x[2];return a<=b?[a,b]:[b,a]}x=v.match(/^(\d+)$/);return x?[+x[1],+x[1]]:null};
const range=m=>{const r=days(m);if(!r)return '';const a=today(),b=today();a.setDate(a.getDate()+r[0]);b.setDate(b.getDate()+r[1]);return r[0]===r[1]?fmt(a):`${fmt(a)} to ${fmt(b)}`};
const showEta=()=>{const m=sel.value;if(!m){eta.innerHTML='';return}const r=m===NS?'':range(m);eta.innerHTML=r?`If you order today, expected delivery: <b>${esc(r)}</b>. This is an estimate; we confirm it with your quote.`:'We will confirm the delivery date with your quote.'};
sel.addEventListener('change',showEta);
document.addEventListener('click',e=>{const a=e.target.closest('a[data-quote]');if(!a)return;sel.value=a.dataset.quote;showEta();clr(sel);setTimeout(()=>sel.focus({preventScroll:true}),50)});
/* files: the page keeps the names only; nothing is uploaded */
const OK=/\.(pdf|xlsx?|docx?|jpe?g|png)$/i;let files=[];
const fi=G('bqfile'),fl=G('bqfl'),fe=G('e-file'),fw=G('bqfwarn');
const drawFiles=()=>{fl.innerHTML=files.map((x,k)=>`<li><span>${esc(x.name)}</span><button type="button" data-k="${k}" aria-label="Remove ${esc(x.name)}">Remove</button></li>`).join('');
 fw.hidden=!files.length;fw.innerHTML=files.length?`<b>Please attach these files in the chat before you send.</b> The page cannot attach them for you. Files: ${files.map(x=>esc(x.name)).join(', ')}`:''};
G('bqpick').addEventListener('click',()=>fi.click());
fi.addEventListener('change',()=>{const bad=[];[...fi.files].forEach(x=>{if(!OK.test(x.name))bad.push(x.name);else if(!files.some(y=>y.name===x.name&&y.size===x.size))files.push({name:x.name,size:x.size})});fi.value='';
 fe.textContent=bad.length?`Only PDF, Excel, Word, JPG or PNG files can be added. Not added: ${bad.join(', ')}`:'';drawFiles()});
fl.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;files.splice(+b.dataset.k,1);drawFiles();const nb=fl.querySelector('button')||G('bqpick');nb.focus()});
/* checks */
const el=n=>f.elements[n];
const setErr=(n,t)=>{const i=el(n),s=G('e-'+n);if(!s)return;s.textContent=t;if(i&&i.setAttribute)i.setAttribute('aria-invalid',t?'true':'false')};
const clr=i=>{if(i&&i.name)setErr(i.name,'')};
f.addEventListener('input',e=>clr(e.target));f.addEventListener('change',e=>{if(e.target.name&&e.target.name!=='docs')clr(e.target)});
const phoneOk=v=>{const d=v.replace(/[\s().-]/g,'');return /^(\+?91|0)?[6-9]\d{9}$/.test(d)||/^\+\d{10,15}$/.test(d)};
const check=()=>{const v=n=>String(el(n).value||'').trim();const e={};
 if(!v('mat'))e.mat='Choose a material, or pick "Not sure, please suggest".';
 const q=v('qty').replace(/,/g,'');if(!q)e.qty='Enter the quantity.';else if(!/^\d+(\.\d+)?$/.test(q)||+q<=0)e.qty='Enter the quantity as a number, e.g. 5000.';
 if(!v('purpose'))e.purpose='Choose what the material is for.';
 if(!v('addr'))e.addr='Enter the delivery address.';
 if(!v('city'))e.city='Enter the city.';
 if(!v('state'))e.state='Choose the state.';
 if(!v('pin'))e.pin='Enter the PIN code.';else if(!/^[1-9]\d{5}$/.test(v('pin')))e.pin='Enter a 6-digit PIN code, e.g. 560001.';
 if(v('need')&&v('need')<iso(today()))e.need='Pick today or a later date.';
 if(!v('name'))e.name='Enter your name.';
 if(!v('phone'))e.phone='Enter your phone number.';else if(!phoneOk(v('phone')))e.phone='Enter a 10-digit mobile number, or add the country code with +.';
 if(v('email')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))e.email='Check the email address.';
 ['mat','qty','purpose','addr','city','state','pin','need','name','phone','email'].forEach(n=>setErr(n,e[n]||''));
 const first=Object.keys(e)[0];if(first){el(first).focus();msg.textContent=`Please fix ${Object.keys(e).length===1?'the field':'the '+Object.keys(e).length+' fields'} marked in red.`;return null}
 const docs=[...f.querySelectorAll('input[name=docs]:checked')].map(x=>x.value);
 return {mat:v('mat'),qty:q,unit:v('unit'),purpose:v('purpose'),spec:v('spec'),docs,addr:v('addr'),city:v('city'),state:v('state'),pin:v('pin'),need:v('need'),name:v('name'),phone:v('phone'),co:v('co'),email:v('email')}};
const text=(d,wa)=>{const H=s=>wa?`*${s}*`:s.toUpperCase();const r=d.mat===NS?'':range(d.mat);
 const nd=d.need?fmt(new Date(d.need+'T00:00:00')):'Not given';
 return [wa?'*Geosynthetics enquiry*':'Geosynthetics enquiry','',
 H('Your requirement'),`Material: ${d.mat}`,`Quantity: ${d.qty} ${d.unit}`,`Purpose: ${d.purpose}`,`Specification: ${d.spec||'Not given'}`,'',
 H('BOQ or drawing'),files.length?`Files to attach (${files.length}): ${files.map(x=>x.name).join(', ')}`:'No files',
 '',H('Documents needed'),d.docs.length?d.docs.map(x=>'- '+x).join('\n'):'None asked','',
 H('Delivery'),`Address: ${d.addr}`,`${d.city}, ${d.state} ${d.pin}`,`Needed on site: ${nd}`,`Expected delivery: ${r?r+' (estimate, to be confirmed with the quote)':'To be confirmed with the quote'}`,'',
 H('Contact'),`Name: ${d.name}`,`Phone: ${d.phone}`,`Company: ${d.co||'Not given'}`,`Email: ${d.email||'Not given'}`,'',
 'Sent from the Geosynthetics India website'].join('\n')};
const WA=String(ENQUIRY_WHATSAPP||'').replace(/\D/g,''),waOk=/^\d{10,15}$/.test(WA);
const EM=String(ENQUIRY_EMAIL||'').trim(),emOk=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(EM);
const bwa=G('bqwa'),bem=G('bqem'),to=G('bqto');
bwa.setAttribute('aria-disabled',String(!waOk));bem.setAttribute('aria-disabled',String(!emOk));
if(!waOk&&!emOk)msg.textContent='Sending on WhatsApp and by email opens soon. You can fill the form and copy your enquiry now.';
else{to.hidden=false;to.textContent=[waOk?`WhatsApp: +${WA}`:'',emOk?`Email: ${EM}`:''].filter(Boolean).join('  ·  ')}
const att=()=>files.length?` Please attach these files in the chat before you send: ${files.map(x=>x.name).join(', ')}.`:'';
/* plain links open outside the page frame; the link is filled in only after the checks pass */
bwa.addEventListener('click',e=>{if(!waOk){e.preventDefault();return}const d=check();if(!d){e.preventDefault();return}
 bwa.href=`https://wa.me/${WA}?text=${encodeURIComponent(text(d,true))}`;msg.textContent='WhatsApp should open in a new tab with your enquiry written out.'+att()+' Your enquiry reaches us only when you press send in WhatsApp.'});
bem.addEventListener('click',e=>{if(!emOk){e.preventDefault();return}const d=check();if(!d){e.preventDefault();return}
 bem.href=`mailto:${encodeURIComponent(EM).replace(/%40/g,'@')}?subject=${encodeURIComponent(`Geosynthetics enquiry: ${d.mat}, ${d.qty} ${d.unit}`)}&body=${encodeURIComponent(text(d,false))}`;
 msg.textContent='Your email app should open with your enquiry written out.'+att()+` Your enquiry reaches us only when you press send there. If no email app opened, use Copy enquiry and send it to ${EM}.`});
G('bqcp').addEventListener('click',()=>{const d=check();if(!d)return;const t=text(d,false);out.value=t;
 const fall=()=>{out.hidden=false;out.focus();out.select();msg.textContent='Your browser did not allow copying here. Select the text below and copy it.'};
 const done=()=>{out.hidden=true;msg.textContent='Enquiry copied. You can paste it into a message or an email.'+att()};
 try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(done,()=>{out.hidden=false;out.select();try{document.execCommand('copy')?done():fall()}catch(x){fall()}});else{out.hidden=false;out.select();document.execCommand('copy')?done():fall()}}catch(x){fall()}});
}
/* how we work: return arrow from step 7 to step 2 */
{const fc=G('fc'),pa=G('fcpath'),tx=G('fctxt');
const draw=()=>{const c=fc.getBoundingClientRect(),g=id=>{const b=G(id).getBoundingClientRect();return{l:b.left-c.left,r:b.right-c.left,t:b.top-c.top,b:b.bottom-c.top}};
 const a=g('fs7'),b=g('fs2'),H=fc.clientHeight,W=fc.clientWidth;
 if(a.l>b.r){const x=a.l-20,y=H-26,cx=(b.l+b.r)/2,ay=a.t+(a.b-a.t)/2;
  pa.setAttribute('d',`M${a.l} ${ay}H${x}V${y}H${cx}V${b.b+4}`);tx.setAttribute('x',(cx+x)/2);tx.setAttribute('y',y+18);tx.setAttribute('text-anchor','middle');tx.removeAttribute('transform')}
 else{const x=W-18,ay=a.t+(a.b-a.t)/2,by=b.t+(b.b-b.t)/2;
  pa.setAttribute('d',`M${a.r} ${ay}H${x}V${by}H${b.r+4}`);const my=(ay+by)/2;tx.setAttribute('x',x-7);tx.setAttribute('y',my);tx.setAttribute('text-anchor','middle');tx.setAttribute('transform',`rotate(-90 ${x-7} ${my})`)}};
draw();if('ResizeObserver' in window)new ResizeObserver(draw).observe(fc);window.addEventListener('resize',draw);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);}

/* scroll reveal and counters */
{const red=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!red&&'IntersectionObserver' in window){const els=document.querySelectorAll('main .m, main h2, .li, .rows li, .mx');els.forEach(e=>e.classList.add('rv'));const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e));
 document.querySelectorAll('#figs b').forEach(b=>{const n=+b.textContent;let k=0;const t=setInterval(()=>{k++;b.textContent=Math.round(n*k/20);if(k>=20)clearInterval(t)},40)});}}
let Q=[];try{Q=JSON.parse(document.getElementById('faqld').textContent).mainEntity}catch(e){}
G('fq').innerHTML=Q.map(x=>`<details><summary>${esc(x.name)}</summary><p>${esc(x.acceptedAnswer.text)}</p></details>`).join('');
G('upd').textContent="Last updated "+UPDATED+".";

/* ===== Store: product tiles, search, links between pages ===== */
{
const MODE="static";
/* product photos: data in source/generator/photos.js */
Object.assign(PHOTOS,{"Geotextile":{"src":"/images/products/geotextile-site-blocks.jpg","sm":"/images/products/geotextile-site-blocks-sm.jpg","alt":"White nonwoven geotextile sheets laid in overlapping strips and held down with concrete blocks","ai":false},"Geogrid":{"src":"/images/products/geogrid-sample.jpg","sm":"/images/products/geogrid-sample-sm.jpg","alt":"Sample of black polypropylene biaxial geogrid on a white background","ai":false},"Asphalt grid":{"src":"/images/products/asphalt-grid-road.jpg","sm":"/images/products/asphalt-grid-road-sm.jpg","alt":"Glass fibre asphalt interlayer grid laid on a highway lane, with a pneumatic-tyred roller pressing it down","ai":false},"Geocell":{"src":"/images/products/geocell-site-wide.jpg","sm":"/images/products/geocell-site-wide-sm.jpg","alt":"Large area of black perforated HDPE geocell opened out over prepared ground","ai":false},"Geomembrane":{"src":"/images/products/geomembrane.jpg","sm":"/images/products/geomembrane-sm.jpg","alt":"Roll of black HDPE geomembrane, partly unrolled","ai":false},"GCL":{"src":"/images/products/geosynthetic-clay-liner.jpg","sm":"/images/products/geosynthetic-clay-liner-sm.jpg","alt":"Roll of geosynthetic clay liner with a corner cut back to show the bentonite layer between two geotextiles","ai":false},"Geocomposite":{"src":"/images/products/drainage-geocomposite.jpg","sm":"/images/products/drainage-geocomposite-sm.jpg","alt":"Roll of drainage geocomposite with a black geonet core between white geotextile layers, one corner peeled back","ai":false},"PVD":{"src":"/images/products/prefabricated-vertical-drain.jpg","sm":"/images/products/prefabricated-vertical-drain-sm.jpg","alt":"Rolls of prefabricated vertical drain, one end opened to show the grooved plastic core inside the filter jacket","ai":false},"Geotube":{"src":"/images/products/geotube-geobag.jpg","sm":"/images/products/geotube-geobag-sm.jpg","alt":"Sand-filled geotextile tube and stacked geobags on a beach","ai":false}});
const ICONS={"Geotextile":"<path d=\"M8 20q8-8 16 0t16 0 16 0M8 32q8-8 16 0t16 0 16 0M8 44q8-8 16 0t16 0 16 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/>","Geogrid":"<path d=\"M10 10H54V54H10Z M24.7 10V54M39.3 10V54M10 24.7H54M10 39.3H54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>","Asphalt grid":"<rect x=\"6\" y=\"36\" width=\"52\" height=\"16\" rx=\"3\" fill=\"currentColor\" opacity=\".35\"/><path d=\"M6 30H58M6 22H58M14 14V34M26 14V34M38 14V34M50 14V34\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/>","Geocell":"<path d=\"M18 8l10 6v12l-10 6-10-6V14zM38 8l10 6v12l-10 6-10-6V14zM28 26l10 6v12l-10 6-10-6V32zM48 26l10 6v12l-10 6-10-6V32zM8 26l10 6v12l-10 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/>","Geomembrane":"<path d=\"M6 20q26-12 52 0v26q-26-12-52 0z\" fill=\"currentColor\" opacity=\".3\"/><path d=\"M6 20q26-12 52 0v26q-26-12-52 0zM6 20v26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/>","GCL":"<rect x=\"6\" y=\"14\" width=\"52\" height=\"8\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"6\" y=\"42\" width=\"52\" height=\"8\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><g fill=\"currentColor\"><circle cx=\"14\" cy=\"32\" r=\"2.6\"/><circle cx=\"24\" cy=\"29\" r=\"2.6\"/><circle cx=\"34\" cy=\"33\" r=\"2.6\"/><circle cx=\"44\" cy=\"29\" r=\"2.6\"/><circle cx=\"52\" cy=\"33\" r=\"2.6\"/><circle cx=\"19\" cy=\"36\" r=\"2\"/><circle cx=\"39\" cy=\"37\" r=\"2\"/></g>","Geocomposite":"<path d=\"M6 40H58\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M8 32l8-12 8 12 8-12 8 12 8-12 8 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M10 50h8M28 50h8M46 50h8\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".7\"/>","PVD":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M14 8V56M26 8V56M38 8V56M50 8V56\"/></g><g stroke=\"currentColor\" stroke-width=\"2\" opacity=\".6\"><path d=\"M10 16h8M22 24h8M34 16h8M46 24h8M10 34h8M22 42h8M34 34h8M46 42h8\"/></g>","Geotube":"<rect x=\"6\" y=\"22\" width=\"52\" height=\"22\" rx=\"11\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"6\" y=\"22\" width=\"52\" height=\"22\" rx=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M4 52q7-5 14 0t14 0 14 0 14 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>","Erosion mat":"<path d=\"M6 46L58 30\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M16 42v-10M16 34l-5-5M16 34l5-6M32 37v-11M32 28l-5-5M32 28l5-6M48 32v-10M48 24l-5-5M48 24l5-6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>","Gabion":"<path d=\"M8 22l12-10h36l-12 10zM8 22h36v30H8zM44 22l12-10v30L44 52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g fill=\"currentColor\" opacity=\".55\"><circle cx=\"16\" cy=\"31\" r=\"4\"/><circle cx=\"28\" cy=\"30\" r=\"4.5\"/><circle cx=\"38\" cy=\"32\" r=\"3.5\"/><circle cx=\"18\" cy=\"43\" r=\"4.5\"/><circle cx=\"31\" cy=\"43\" r=\"4\"/></g>"};
const SLUG={"Geotextile":"geotextile","Geogrid":"geogrid","Asphalt grid":"asphalt-interlayer-grid","Geocell":"geocell","Geomembrane":"geomembrane","GCL":"geosynthetic-clay-liner","Geocomposite":"drainage-geocomposite","PVD":"prefabricated-vertical-drain","Geotube":"geotube-geobag","Erosion mat":"erosion-control-mat","Gabion":"gabion"};
const K4=Object.fromEntries(Object.entries(SLUG).map(([k,s])=>[s,k]));
const PAGE={"spotlight":"/news/","bodies":"/news/","news":"/news/","research":"/research/","sustain":"/research/","cases":"/case-studies/","design":"/design-build/","savings":"/design-build/","learn":"/design-build/","design-build":"/design-build/","team":"/design-build/","solutions":"/design-build/","software":"/design-build/","dbcases":"/design-build/","makers":"/suppliers/","suppliers":"/suppliers/","applicators":"/suppliers/","labs":"/testing-labs/","materials":"/materials/","codes":"/design-build/","buy":"/","how":"/","callback":"/","faq":"/","shop":"/","home":"/","more":"/"};
const ico=k=>'<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">'+(ICONS[k]||'')+'</svg>';
const nSup=k=>COMPANIES.filter(c=>c.m.includes(k)).length;
const href=k=>MODE==='app'?'#p-'+SLUG[k]:'/materials/'+SLUG[k]+'/';
const quoteHref=k=>MODE==='app'||document.getElementById('bqf')?'#buy':'/?quote='+encodeURIComponent(k)+'#buy';
const first=s=>{const t=String(s).split(/,\s*/);return t.slice(0,2).join(', ')};
const tile=m=>{const p=PHOTOS[m.k];return '<article class="tile" data-k="'+esc(m.k)+'"><a class="ic" href="'+href(m.k)+'" tabindex="-1" aria-hidden="true">'+(p&&p.src?'<img src="'+esc(p.sm||p.src)+'" alt="" loading="lazy">'+(p.ai?'<span class="ai">Illustration</span>':''):ico(m.k))+'</a><div class="bd"><h3><a href="'+href(m.k)+'">'+esc(m.n)+'</a></h3><div class="tg">'+m.f.map(x=>'<span>'+F[x]+'</span>').join('')+'</div><p class="use">'+esc(first(m.u))+'</p><p class="meta">'+nSup(m.k)+' suppliers listed · Price on quote</p><div class="ta"><a class="sec" href="'+href(m.k)+'">View details</a><a class="pri" href="'+quoteHref(m.k)+'" data-quote="'+esc(m.k)+'">Get a quote</a></div></div></article>'};
/* design-build: ground improvement and highway case studies */
{const dbc=document.getElementById('dbc');if(dbc)dbc.innerHTML=['PVD','Geotextile','Geocell','Geogrid','Asphalt grid'].map(k=>CASES.find(c=>c.k===k)).filter(Boolean).map(c=>'<a href="#'+cid(c.k)+'"><b>'+esc(c.t)+'</b><span>'+esc(c.pl)+' · '+esc(c.k)+'</span><span>'+esc(c.big)+'</span><i>Read the case ›</i></a>').join('')}
/* product tiles with function filter and search */
const tl=document.getElementById('tiles'),fch=document.getElementById('fchips'),tc=document.getElementById('tcnt');
let fn=-1;
if(fch)fch.innerHTML=['All products',...F].map((x,i)=>'<button type="button" data-f="'+(i-1)+'">'+esc(x)+'</button>').join('');
const sterm=()=>String((document.getElementById('q')||{}).value||'').trim().toLowerCase();
const hit=(m,t)=>!t||(m.n+' '+m.k+' '+m.u+' '+m.p+' '+m.f.map(x=>F[x]).join(' ')+' '+COMPANIES.filter(c=>c.m.includes(m.k)).map(c=>c.n).join(' ')).toLowerCase().includes(t);
const supHits=t=>t?COMPANIES.filter(c=>(c.n+' '+c.m.join(' ')+' '+c.brands).toLowerCase().includes(t)).length:0;
const drawTiles=()=>{if(!tl)return 0;const t=sterm();const list=M.filter(m=>(fn<0||m.f.includes(fn))&&hit(m,t));
 if(fch)fch.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.f===fn)));
 const sh=supHits(t),sup=MODE==='app'||!PAGE.makers?'#makers':PAGE.makers;
 tc.textContent=(list.length===M.length?'All '+M.length+' products':list.length+' of '+M.length+' products')+(t?' for "'+(document.getElementById('q').value.trim())+'"':'')+(fn>=0?' · '+F[fn]:'');
 tl.innerHTML=list.length?list.map(tile).join(''):'<div class="nores">No product matches'+(t?' "'+esc(document.getElementById('q').value.trim())+'"':'')+'. '+(sh?'<a href="'+esc(sup)+'">'+sh+' supplier'+(sh>1?'s':'')+' match in the supplier directory</a>, or ':'')+'<a href="#buy" data-quote="Not sure, please suggest">ask us to suggest a product</a>.</div>';
 return list.length};
if(fch)fch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fn=+b.dataset.f;drawTiles()});
drawTiles();
const qi2=document.getElementById('q');
if(qi2)qi2.addEventListener('input',drawTiles);

/* links to the other pages of the site */
const go=id=>{if(PAGE[id])return PAGE[id];if(/^case-/.test(id))return PAGE.cases||'';return ''};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;const id=a.getAttribute('href').slice(1);if(!id||document.getElementById(id))return;
 if(id==='buy'&&a.dataset.quote){e.preventDefault();location.href='/?quote='+encodeURIComponent(a.dataset.quote)+'#buy';return}
 if(id==='makers'&&a.dataset.mat){e.preventDefault();location.href='/materials/'+(SLUG[a.dataset.mat]||'')+'/#suppliers';return}
 const u=go(id);if(u){e.preventDefault();location.href=u+(u.indexOf('#')<0?'#'+id:'')}});
/* old links such as /#research now open the page that holds that part */
{const id=location.hash.slice(1);if(id&&!document.getElementById(id)&&go(id)&&location.pathname==='/')location.replace(go(id)+'#'+id)}
const sp=new URLSearchParams(location.search);
{const k=sp.get('quote'),s=document.getElementById('bqmat');if(k&&s&&s.tagName==='SELECT'&&[...s.options].some(o=>o.value===k)){s.value=k;s.dispatchEvent(new Event('change',{bubbles:true}))}}
{const t=sp.get('q'),qq=document.getElementById('q');if(t&&qq&&tl){qq.value=t;drawTiles()}}
document.getElementById('sf').addEventListener('submit',e=>{e.preventDefault();const t=String(document.getElementById('q').value||'').trim();
 if(!tl){location.href='/?q='+encodeURIComponent(t)+'#shop';return}
 const n=drawTiles();if(!n&&t&&supHits(t.toLowerCase()))location.href='/suppliers/';else document.getElementById('shop').scrollIntoView()});

}

}
