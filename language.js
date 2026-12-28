(() => {
'use strict';

const dictionary = {
"REAL BLOOD NETWORK":"वास्तविक रक्तदाता नेटवर्क",
"Find Real Blood Donors":"वास्तविक रक्तदाता खोजें",
"Find Real Donors →":"वास्तविक रक्तदाता खोजें →",
"Check Blood Availability →":"रक्त उपलब्धता जांचें →",
"Nearby Blood Banks":"नजदीकी ब्लड बैंक",
"Locate Blood Banks →":"ब्लड बैंक खोजें →",
"Sample Donor Directory":"नमूना रक्तदाता निर्देशिका",
"Connect with existing blood donor networks and official blood banks in your area.":"अपने क्षेत्र के रक्तदाता नेटवर्क और आधिकारिक ब्लड बैंक से जुड़ें।",
"Search voluntary blood donors by blood group, state, district and city.":"रक्त समूह, राज्य, जिला और शहर के अनुसार स्वैच्छिक रक्तदाता खोजें।",
"Access the official blood bank directory and check reported blood availability.":"आधिकारिक ब्लड बैंक निर्देशिका और दर्ज रक्त उपलब्धता देखें।",
"Explore mapped blood banks around your location.":"अपने आसपास के मानचित्र में दर्ज ब्लड बैंक खोजें।",

"Home":"होम",
"About":"परिचय",
"About Us":"हमारे बारे में",
"Find Blood":"रक्त खोजें",
"Emergency Services":"आपातकालीन सेवाएं",
"Emergency Contacts":"आपातकालीन संपर्क",
"Nearby Hospitals":"नजदीकी अस्पताल",
"Ambulance Finder":"एम्बुलेंस खोजें",
"Hospital Availability":"अस्पताल उपलब्धता",
"Awareness":"जागरूकता",
"Community":"समुदाय",
"Contact":"संपर्क",
"CONNECTING LIVES • SAVING HOPE":"जीवन जोड़ें • उम्मीद बचाएं",
"Every Drop Counts.":"हर बूंद अनमोल है।",
"Every Second Matters.":"हर सेकंड महत्वपूर्ण है।",
"Connecting blood donors, hospitals and emergency services through one accessible platform.":"रक्तदाताओं, अस्पतालों और आपातकालीन सेवाओं को एक मंच पर जोड़ना।",
"Become a Donor":"रक्तदाता बनें",
"EMERGENCY ASSISTANCE":"आपातकालीन सहायता",
"Help is one call away.":"सहायता बस एक कॉल दूर है।",
"Ambulance (HP)":"एम्बुलेंस (हिमाचल)",
"FIND YOUR MATCH":"अपना रक्त समूह खोजें",
"Search by Blood Group":"रक्त समूह से खोजें",
"Select the required blood group to explore sample donor profiles.":"नमूना रक्तदाता खोजने के लिए रक्त समूह चुनें।",
"ONE PLATFORM • MULTIPLE SOLUTIONS":"एक मंच • अनेक समाधान",
"Emergency Healthcare Hub":"आपातकालीन स्वास्थ्य केंद्र",
"DONOR NETWORK":"रक्तदाता नेटवर्क",
"Blood Donor Directory":"रक्तदाता निर्देशिका",
"Search sample donors by blood group and location.":"रक्त समूह और स्थान के अनुसार नमूना रक्तदाता खोजें।",
"Find Donors →":"रक्तदाता खोजें →",
"Explore hospitals and blood banks near your location.":"अपने आसपास के अस्पताल और ब्लड बैंक खोजें।",
"Explore Hospitals →":"अस्पताल खोजें →",
"Smart Ambulance Finder":"स्मार्ट एम्बुलेंस खोज",
"Explore simulated ambulance response estimates.":"एम्बुलेंस पहुंचने के अनुमानित समय का डेमो देखें।",
"Find Ambulance →":"एम्बुलेंस खोजें →",
"Demo stretcher status and alternative hospital options.":"स्ट्रेचर उपलब्धता और वैकल्पिक अस्पतालों का डेमो।",
"Check Status →":"स्थिति जांचें →",
"Quick access to emergency helpline numbers.":"आपातकालीन हेल्पलाइन नंबर तुरंत प्राप्त करें।",
"Emergency Help →":"आपातकालीन सहायता →",
"Emergency Help":"आपातकालीन सहायता",
"Request Blood & Register":"रक्त अनुरोध और पंजीकरण",
"Join the donor network or create a sample blood request.":"रक्तदाता नेटवर्क से जुड़ें या नमूना रक्त अनुरोध बनाएं।",
"Request Blood":"रक्त का अनुरोध",
"Register Donor":"रक्तदाता पंजीकरण",
"Blood Awareness Centre":"रक्त जागरूकता केंद्र",
"Understand blood groups, donation and medical eligibility.":"रक्त समूह, रक्तदान और चिकित्सा पात्रता समझें।",
"Learn More →":"अधिक जानें →",
"Community & Donation Camps":"समुदाय और रक्तदान शिविर",
"Discover sample camps and join our Chain of Life initiative.":"नमूना शिविर देखें और जीवन श्रृंखला अभियान से जुड़ें।",
"Explore Community →":"समुदाय देखें →",
"OUR SOCIAL IMPACT INITIATIVE":"हमारी सामाजिक पहल",
"Chain of Life":"जीवन श्रृंखला",
"Receive Hope. Give Hope. Keep the Chain Alive.":"उम्मीद पाएं। उम्मीद दें। जीवन श्रृंखला बनाए रखें।",
"Donate":"रक्तदान",
"Receive":"प्राप्त करें",
"Recover":"स्वस्थ हों",
"Give Back":"सहयोग करें",
"Take the LifeSaver Pledge":"जीवन रक्षक संकल्प लें",
"SMALL ACTIONS • BIG IMPACT":"छोटे प्रयास • बड़ा प्रभाव",
"Be Someone's Hope.":"किसी की उम्मीद बनें।",
"01 / DONATE":"01 / रक्तदान",
"02 / CONNECT":"02 / जुड़ें",
"03 / GIVE BACK":"03 / सहयोग",
"Your blood can make a difference.":"आपका रक्त बदलाव ला सकता है।",
"Every second matters.":"हर सेकंड महत्वपूर्ण है।",
"Keep the Chain of Life alive.":"जीवन श्रृंखला को बनाए रखें।",
"Take the Pledge":"संकल्प लें",
"OUR PURPOSE":"हमारा उद्देश्य",
"About LifeLink":"LifeLink के बारे में",
"CONNECT WITH US":"हमसे जुड़ें",
"Contact & Feedback":"संपर्क और प्रतिक्रिया",
"Your Name":"आपका नाम",
"Email Address":"ईमेल पता",
"Your Message":"आपका संदेश",
"Submit Feedback":"प्रतिक्रिया दें",
"Quick Links":"महत्वपूर्ण लिंक",
"Official Resources":"आधिकारिक संसाधन",
"Emergency Response":"आपातकालीन प्रतिक्रिया",
"Ministry of Health":"स्वास्थ्य मंत्रालय",
"Information":"जानकारी",
"Privacy & Safety":"गोपनीयता और सुरक्षा",
"Back to Top ↑":"ऊपर जाएं ↑",
"Technology for humanity.":"मानवता के लिए तकनीक।",
"REAL LOCATION SEARCH":"वास्तविक स्थान खोज",
"Search Radius":"खोज की दूरी",
"Within 5 km":"5 किमी के भीतर",
"Within 10 km":"10 किमी के भीतर",
"Within 25 km":"25 किमी के भीतर",
"Within 50 km":"50 किमी के भीतर",
"Find Hospitals Near Me":"मेरे आसपास अस्पताल खोजें",
"Refresh Nearby Hospitals":"अस्पताल सूची अपडेट करें",
"OR SEARCH MANUALLY":"या स्थान स्वयं दर्ज करें",
"Village, City or PIN Code":"गांव, शहर या पिन कोड",
"Search Nearby Hospitals":"नजदीकी अस्पताल खोजें",
"Search on Google Maps →":"गूगल मैप्स पर खोजें →",
"Get Directions":"रास्ता देखें",
"Call Hospital":"अस्पताल को कॉल करें",
"Call 108":"108 पर कॉल करें",
"Become a LifeSaver":"जीवन रक्षक बनें",
"Sample Donor Name":"नमूना रक्तदाता का नाम",
"Blood Group":"रक्त समूह",
"Sample Location":"नमूना स्थान",
"Register Sample Donor":"नमूना रक्तदाता पंजीकरण",
"Sample Request Name":"नमूना अनुरोध नाम",
"Required Blood Group":"आवश्यक रक्त समूह",
"Sample Hospital":"नमूना अस्पताल",
"Create Demo Request":"डेमो अनुरोध बनाएं",
"Community Blood Requests":"सामुदायिक रक्त अनुरोध",
"Join Chain of Life":"जीवन श्रृंखला से जुड़ें",
"LifeSaver Pledge":"जीवन रक्षक संकल्प",
"I Take the Pledge":"मैं संकल्प लेता हूं",
"Clear Local Demo Data":"स्थानीय डेमो डेटा हटाएं",
"Detecting your location...":"आपका स्थान खोज रहे हैं...",
"Finding your location...":"आपका स्थान खोज रहे हैं...",
"Select your correct location below.":"नीचे सही स्थान चुनें।",
"No matching sample donors.":"कोई नमूना रक्तदाता नहीं मिला।",
"Filter by location...":"स्थान से खोजें...",
"Invalid location.":"अमान्य स्थान।",
"Please complete all required fields.":"सभी आवश्यक जानकारी भरें।",
"Sample donor registered on this device.":"नमूना रक्तदाता इस डिवाइस पर पंजीकृत है।",
"Demo blood request saved locally.":"डेमो रक्त अनुरोध स्थानीय रूप से सुरक्षित है।",
"Available":"उपलब्ध",
"Unavailable":"अनुपलब्ध",
"All":"सभी",
"Demo form only. Messages are not sent to a server.":"केवल डेमो फॉर्म। संदेश सर्वर पर नहीं भेजे जाते।",
"Simulated response estimates — not live ambulance tracking.":"अनुमानित समय का डेमो — वास्तविक एम्बुलेंस ट्रैकिंग नहीं।",
"Illustrative stretcher availability. Confirm directly with hospitals.":"स्ट्रेचर उपलब्धता केवल उदाहरण है। अस्पताल से पुष्टि करें।",
"Competition prototype — sample directory data. Not a live medical dispatch service.":"प्रतियोगिता प्रोटोटाइप — नमूना निर्देशिका डेटा। वास्तविक चिकित्सा सेवा नहीं।",
"I understand this is a demo registration.":"मैं समझता हूं कि यह डेमो पंजीकरण है।",
"For actual emergencies, contact a hospital or emergency service.":"वास्तविक आपातकाल में अस्पताल या आपातकालीन सेवा से संपर्क करें।",
"Blood compatibility and donation eligibility must be determined by qualified medical professionals.":"रक्त अनुकूलता और रक्तदान पात्रता का निर्णय योग्य चिकित्सा विशेषज्ञ करें।",
"Discover actual mapped hospitals near your current location.":"अपने वर्तमान स्थान के आसपास वास्तविक मानचित्र में दर्ज अस्पताल खोजें।",
"Blood recipients can help others through voluntary donation when medically eligible, or by encouraging eligible donors.":"रक्त प्राप्तकर्ता चिकित्सा पात्रता मिलने पर स्वैच्छिक रक्तदान या योग्य रक्तदाताओं को प्रोत्साहित करके सहयोग कर सकते हैं।",
"I voluntarily pledge to support blood donation when medically eligible, or help connect eligible donors.":"मैं चिकित्सा पात्रता मिलने पर स्वैच्छिक रक्तदान या योग्य रक्तदाताओं को जोड़ने का संकल्प लेता हूं।"
};

const reverse = Object.fromEntries(
 Object.entries(dictionary).map(([a,b])=>[b,a])
);

let lang = 'en';
try {
 lang = localStorage.getItem('lifelink_language') === 'hi' ? 'hi' : 'en';
} catch {}

const toggle = document.createElement('button');
toggle.id = 'languageToggle';
toggle.type = 'button';
toggle.setAttribute('aria-label','Switch language');

document.querySelector('.sos-button').before(toggle);

function translate(value) {
 const key = value.trim().replace(/\s+/g,' ');
 const target = lang === 'hi' ? dictionary[key] : reverse[key];
 return target ? value.replace(value.trim(),target) : value;
}

function apply() {
 document.documentElement.lang = lang;
 toggle.textContent = lang === 'hi' ? 'EN' : 'हिंदी';

 const walker = document.createTreeWalker(
 document.body, NodeFilter.SHOW_TEXT
 );

 let node;
 while ((node = walker.nextNode())) {
   if (node.parentElement.closest(
    'script,style,textarea,svg,#languageToggle,#locationMatches,#hospitalResults h3'
   )) continue;

   const parent = node.parentElement;
   if (parent.tagName === 'OPTION' && !parent.hasAttribute('value')) {
      parent.value = parent.textContent.trim();
   }

   const next = translate(node.nodeValue);
   if (next !== node.nodeValue) node.nodeValue = next;
 }

 document.querySelectorAll('[placeholder]').forEach(el=>{
   const next = translate(el.placeholder);
   if (next !== el.placeholder) el.placeholder = next;
 });
}

toggle.addEventListener('click',()=>{
 lang = lang === 'en' ? 'hi' : 'en';
 try {localStorage.setItem('lifelink_language',lang);} catch {}
 apply();
});

let scheduled = false;

const observer = new MutationObserver(()=>{
 if(scheduled) return;
 scheduled = true;
 requestAnimationFrame(()=>{
   observer.disconnect();
   apply();
   observer.observe(document.body,{
     childList:true,subtree:true,characterData:true
   });
   scheduled = false;
 });
});

apply();
observer.observe(document.body,{
 childList:true,subtree:true,characterData:true
});

})();
