'use strict';

/* ======================================
   LIFELINK — INTERACTIVE DEMO ENGINE
   DISHA EXPO 2026 | TEAM GC DHALIARA
====================================== */

const $ = id => document.getElementById(id);
const $$ = selector => document.querySelectorAll(selector);

const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const STORAGE = {
    donors: 'lifelink_demo_donors_v1',
    requests: 'lifelink_demo_requests_v1',
    pledge: 'lifelink_demo_pledge_v1'
};

let selectedGroup = null;
let toastTimer;
let activeDialog = null;

/* SAFE LOCAL STORAGE */

function readData(key, fallback = []) {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        toast('Local storage unavailable. Data was not saved.');
        return false;
    }
}

function readArray(key) {
    const value = readData(key, []);
    return Array.isArray(value) ? value : [];
}

/* SAFE DOM HELPERS */

function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}

function makeCard(title, lines, status) {
    const card = element('article', undefined, 'result-card');

    card.append(element('h3', title));

    lines.forEach(line => {
        card.append(element('p', line));
    });

    if (status) {
        card.append(element(
            'strong',
            status.text,
            status.available
                ? 'status-available'
                : 'status-unavailable'
        ));
    }

    return card;
}

function toast(message) {
    const box = $('toast');

    box.textContent = message;
    box.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        box.classList.remove('show');
    }, 3500);
}

/* ======================================
   1. RESPONSIVE NAVIGATION
====================================== */

const menu = $('menuToggle');
const navigation = $('navigation');

function closeMenu() {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    menu.textContent = '☰';

    navigation.querySelectorAll('details').forEach(item => {
        item.open = false;
    });
}

menu.addEventListener('click', () => {
    const opened = navigation.classList.toggle('open');

    menu.textContent = opened ? '×' : '☰';
    menu.setAttribute('aria-expanded', String(opened));
    menu.setAttribute(
        'aria-label',
        opened ? 'Close navigation' : 'Open navigation'
    );
});

navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('click', event => {
    if (!navigation.contains(event.target) &&
        !menu.contains(event.target)) {
        closeMenu();
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 1150) closeMenu();
});

/* ======================================
   2. MODAL ENGINE
====================================== */

function openModal(id) {
    const dialog = $(id);

    if (!dialog || dialog.tagName !== 'DIALOG') return;

    if (activeDialog && activeDialog.open) {
        activeDialog.close();
    }

    if (id === 'campModal') renderCommunity();

    if (id === 'pledgeModal') updatePledge();

    dialog.showModal();
    activeDialog = dialog;
    document.body.style.overflow = 'hidden';
}

$$('[data-open]').forEach(button => {
    button.addEventListener('click', () => {
        openModal(button.dataset.open);
    });
});

$$('dialog').forEach(dialog => {

    const heading = dialog.querySelector('h2');

    if (heading) {
        heading.id = dialog.id + '-title';
        dialog.setAttribute('aria-labelledby', heading.id);
    }

    dialog.querySelector('.close-modal')
        .addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            dialog.close();
        }
    });

    dialog.addEventListener('close', () => {
        if (activeDialog === dialog) {
            activeDialog = null;
            document.body.style.overflow = '';
        }
    });
});

/* ======================================
   3. BLOOD DONOR DIRECTORY
====================================== */

const sampleDonors = GROUPS.flatMap((group, index) => [
    {
        name: 'Sample Donor ' + (index * 2 + 1),
        group,
        location: 'Dhaliara — sample',
        available: true
    },
    {
        name: 'Sample Donor ' + (index * 2 + 2),
        group,
        location: 'Dehra — sample',
        available: false
    }
]);

const donorControls = element('div', undefined, 'donor-controls');

const locationSearch = element('input');
locationSearch.type = 'search';
locationSearch.placeholder = 'Filter by location...';
locationSearch.setAttribute('aria-label', 'Filter donor location');

const availabilityFilter = element('select');
availabilityFilter.setAttribute('aria-label', 'Filter donor availability');

[
    ['all', 'All sample donors'],
    ['available', 'Available in demo']
].forEach(([value, label]) => {
    const option = element('option', label);
    option.value = value;
    availabilityFilter.append(option);
});

donorControls.append(locationSearch, availabilityFilter);
$('donorResults').before(donorControls);

function renderDonors(group = selectedGroup) {

    const output = $('donorResults');
    output.replaceChildren();

    const query = locationSearch.value.trim().toLowerCase();

    const registered = readArray(STORAGE.donors)
        .filter(item =>
            item &&
            typeof item.name === 'string' &&
            typeof item.location === 'string' &&
            GROUPS.includes(item.group)
        );

    const donors = [...sampleDonors, ...registered].filter(donor => {

        const groupMatch = !group || donor.group === group;

        const locationMatch = donor.location
            .toLowerCase().includes(query);

        const availableMatch =
            availabilityFilter.value === 'all' || donor.available;

        return groupMatch && locationMatch && availableMatch;
    });

    output.append(element(
        'h3',
        `${group || 'All groups'} — ${donors.length} sample records`
    ));

    output.append(element(
        'p',
        'Illustrative donor directory. Availability is not medically verified.'
    ));

    if (!donors.length) {
        output.append(element('p', 'No matching sample donors.'));
        return;
    }

    const grid = element('div', undefined, 'results-grid');

    donors.forEach(donor => {

        const card = makeCard(
            donor.name,
            [
                'Blood group: ' + donor.group,
                'Location: ' + donor.location,
                'Record type: Demo'
            ],
            {
                text: donor.available
                    ? 'Available — simulation'
                    : 'Unavailable — simulation',
                available: donor.available
            }
        );

        const button = element(
            'button',
            'Create Demo Request',
            'secondary-btn'
        );

        button.addEventListener('click', () => {
            $('requestForm').elements.group.value = donor.group;
            openModal('requestModal');
        });

        card.append(button);
        grid.append(card);
    });

    output.append(grid);
}

$$('[data-blood]').forEach(button => {

    button.setAttribute('aria-pressed', 'false');

    button.addEventListener('click', () => {

        selectedGroup = button.dataset.blood;

        $$('[data-blood]').forEach(item => {
            item.classList.remove('active');
            item.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        renderDonors();
    });
});

locationSearch.addEventListener('input', () => renderDonors());

availabilityFilter.addEventListener('change', () => renderDonors());

/* ======================================
   4. NEARBY HOSPITALS
====================================== */


/* REAL HOSPITAL DIRECTORY V1 */

let hospitalSearchBusy = false;

function distanceKm(lat1, lon1, lat2, lon2) {
    const rad = n => n * Math.PI / 180;

    const a =
        Math.sin(rad(lat2-lat1)/2) ** 2 +
        Math.cos(rad(lat1)) *
        Math.cos(rad(lat2)) *
        Math.sin(rad(lon2-lon1)/2) ** 2;

    return 6371 * 2 * Math.asin(
        Math.sqrt(Math.min(1, a))
    );
}

async function fetchNearbyHospitals(lat, lon, radius) {

    const query = `
        [out:json][timeout:20];
        (
            nwr["amenity"="hospital"]
                (around:${radius},${lat},${lon});
            nwr["healthcare"="hospital"]
                (around:${radius},${lat},${lon});
        );
        out center;
    `;

    const endpoints = [
        'https://overpass-api.de/api/interpreter',
        'https://overpass.kumi.systems/api/interpreter'
    ];

    for (const endpoint of endpoints) {

        const controller = new AbortController();

        const timer = setTimeout(
            () => controller.abort(), 25000
        );

        try {

            const response = await fetch(
                endpoint + '?data=' +
                encodeURIComponent(query),
                {signal: controller.signal}
            );

            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }

            const data = await response.json();

            if (!Array.isArray(data.elements) || data.remark) {
                throw new Error('Incomplete hospital response');
            }

            return data.elements;

        } catch (error) {

            console.warn(
                'Hospital API unavailable:',
                error.message
            );

        } finally {
            clearTimeout(timer);
        }
    }

    throw new Error('Browser could not retrieve hospital API data.');
}

function hospitalLink(label, url, className) {

    const link = element('a', label, className);

    link.href = url;

    return link;
}

function renderRealHospitals(records, lat, lon, radius) {

    const output = $('hospitalResults');

    output.replaceChildren();

    const seen = new Set();

    const hospitals = records.map(record => {

        const tags = record.tags || {};

        const latitude = record.lat ?? record.center?.lat;
        const longitude = record.lon ?? record.center?.lon;

        if (!Number.isFinite(latitude) ||
            !Number.isFinite(longitude)) return null;

        const name =
            tags['name:en'] ||
            tags.name ||
            tags.official_name ||
            tags['name:hi'] ||
            tags.short_name ||
            'Unnamed mapped hospital';

        return {
            name,
            lat: latitude,
            lon: longitude,
            distance: distanceKm(
                lat, lon, latitude, longitude
            ),
            phone: tags.phone || tags['contact:phone'] || '',
            address: [
                tags['addr:street'],
                tags['addr:city'],
                tags['addr:district'],
                tags['addr:postcode']
            ].filter(Boolean).join(', ')
        };

    }).filter(Boolean)
      .filter(h => h.distance <= radius / 1000)
      .sort((a,b) => a.distance - b.distance)
      .filter(h => {

          const key =
              h.name.toLowerCase() + ':' +
              h.lat.toFixed(3) + ':' +
              h.lon.toFixed(3);

          if (seen.has(key)) return false;

          seen.add(key);
          return true;
      });

    $('locationStatus').textContent =
        hospitals.length +
        ' mapped hospitals found within ' +
        radius / 1000 + ' km.';

    if (!hospitals.length) {

        output.append(element(
            'p',
            'No mapped hospitals found. Try a larger radius or Google Maps.'
        ));

        return;
    }

    output.append(element(
        'p',
        'Sorted by approximate straight-line distance. Confirm services directly with the hospital.'
    ));

    console.info('Hospital records:', records.length);
    console.info('Rendered hospitals:', hospitals.length);

    hospitals.slice(0, 30).forEach(hospital => {

        const card = makeCard(
            hospital.name,
            [
                hospital.distance.toFixed(1) +
                    ' km away (straight-line)',
                hospital.address ||
                    'Detailed address not listed',
                hospital.phone
                    ? 'Listed phone: ' + hospital.phone
                    : 'Phone number not listed'
            ]
        );

        const actions = element(
            'div', undefined, 'hospital-actions'
        );

        const destination =
            hospital.lat + ',' + hospital.lon;

        actions.append(hospitalLink(
            'Get Directions',
            'https://www.google.com/maps/dir/?api=1&destination=' +
            encodeURIComponent(destination),
            'primary-btn'
        ));

        const phone = hospital.phone
            .split(';')[0].trim()
            .replace(/[\s()-]/g, '');

        if (/^\+?\d{6,15}$/.test(phone)) {

            actions.append(hospitalLink(
                'Call Hospital',
                'tel:' + phone,
                'secondary-btn'
            ));
        }

        actions.append(hospitalLink(
            'View Map',
            'https://www.openstreetmap.org/?mlat=' +
            hospital.lat + '&mlon=' +
            hospital.lon + '#map=17/' +
            hospital.lat + '/' + hospital.lon
        ));

        card.classList.add('real-hospital-card');
        card.append(actions);
        output.append(card);
    });

    
    /* HOSPITAL AUTO SCROLL V1 */
    output.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    if (hospitals.length > 30) {
        output.append(element(
            'p', 'Showing the nearest 30 mapped hospitals.'
        ));
    }
}

$('locateHospitals').addEventListener('click', () => {

    if (hospitalSearchBusy) return;

    const button = $('locateHospitals');
    const status = $('locationStatus');
    const output = $('hospitalResults');

    output.replaceChildren();

    if (!navigator.geolocation) {
        status.textContent =
            'Location unavailable. Use the Google Maps option.';
        return;
    }

    hospitalSearchBusy = true;
    button.disabled = true;

    function finish() {
        hospitalSearchBusy = false;
        button.disabled = false;
        button.textContent = 'Refresh Nearby Hospitals';
    }

    status.textContent = 'Detecting your location...';

    navigator.geolocation.getCurrentPosition(
        async position => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const radius = Number(
                $('hospitalRadius').value
            );

            status.textContent =
                'Searching real hospital map records...';

            try {

                const records = await fetchNearbyHospitals(
                    lat, lon, radius
                );

                renderRealHospitals(
                    records, lat, lon, radius
                );

            } catch (error) {

                status.textContent =
                    'Hospital search failed: ' + error.message;

                output.append(hospitalLink(
                    'Search Nearby Hospitals on Maps',
                    'https://www.google.com/maps/search/?api=1&query=' +
                    encodeURIComponent(
                        'hospitals near ' + lat + ',' + lon
                    ),
                    'primary-btn'
                ));

            } finally {
                finish();
            }
        },

        error => {

            status.textContent =
                error.code === 1
                ? 'Location permission denied. Enable location access or use Maps.'
                : 'Unable to detect location. Please retry or use Maps.';

            finish();
        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000
        }
    );
});

/* ======================================
   5. SMART AMBULANCE FINDER
====================================== */

const ambulances = [
    {name: 'Demo Ambulance A', eta: 8},
    {name: 'Demo Ambulance B', eta: 14},
    {name: 'Demo Ambulance C', eta: 21}
];

ambulances.sort((a, b) => a.eta - b.eta)
    .forEach((ambulance, index) => {

        $('ambulanceResults').append(makeCard(
            ambulance.name,
            [
                'Illustrative ETA: ' + ambulance.eta + ' minutes',
                'No live GPS or dispatch connection'
            ],
            {
                text: index === 0
                    ? 'Shortest simulated ETA'
                    : 'Alternative demo option',
                available: index === 0
            }
        ));
    });

/* ======================================
   6. HOSPITAL AVAILABILITY
====================================== */

const hospitals = [
    {name: 'Demo Hospital A', stretchers: 0},
    {name: 'Demo Hospital B', stretchers: 3},
    {name: 'Demo Hospital C', stretchers: 2}
];

function renderHospitals() {

    const output = $('availabilityResults');

    output.replaceChildren();

    hospitals.forEach(hospital => {

        const card = makeCard(
            hospital.name,
            [
                'Sample stretcher count: ' + hospital.stretchers,
                'Availability is simulated'
            ],
            {
                text: hospital.stretchers > 0
                    ? 'Available — demo'
                    : 'Unavailable — demo',
                available: hospital.stretchers > 0
            }
        );

        if (hospital.stretchers === 0) {

            const alternative = hospitals.find(item =>
                item.stretchers > 0
            );

            if (alternative) {
                card.append(element(
                    'p',
                    'Suggested demo alternative: ' + alternative.name
                ));
            }
        }

        output.append(card);
    });
}

renderHospitals();

/* ======================================
   7. DONOR & REQUEST REGISTRATION
====================================== */

$('donorForm').addEventListener('submit', event => {

    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name')).trim();
    const group = String(data.get('group'));
    const location = String(data.get('location')).trim();

    if (!name || !location || !GROUPS.includes(group)) {
        toast('Please complete all required fields.');
        return;
    }

    const donors = readArray(STORAGE.donors);

    donors.push({
        name,
        group,
        location,
        available: false
    });

    if (!saveData(STORAGE.donors, donors)) return;

    form.reset();
    $('donorModal').close();

    renderDonors();

    toast('Sample donor registered on this device.');
});

$('requestForm').addEventListener('submit', event => {

    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name')).trim();
    const group = String(data.get('group'));
    const hospital = String(data.get('hospital')).trim();

    if (!name || !hospital || !GROUPS.includes(group)) {
        toast('Please complete all required fields.');
        return;
    }

    const requests = readArray(STORAGE.requests);

    requests.push({
        name,
        group,
        hospital,
        date: new Date().toLocaleDateString()
    });

    if (!saveData(STORAGE.requests, requests)) return;

    form.reset();
    $('requestModal').close();

    toast('Demo blood request saved locally.');
});

/* ======================================
   8. BLOOD AWARENESS
====================================== */

const awareness = [
    {
        title: 'What are blood groups?',
        text: 'The ABO system classifies blood into A, B, AB and O. The Rh factor further classifies common blood types as positive or negative.'
    },
    {
        title: 'Why donate blood?',
        text: 'Blood donation supports patients undergoing surgery, emergency treatment and treatment for certain medical conditions.'
    },
    {
        title: 'Blood compatibility',
        text: 'Compatibility depends on the blood component and clinical circumstances. Hospitals perform appropriate testing before transfusion.'
    },
    {
        title: 'Donation eligibility',
        text: 'Age, health, weight, medical history and other factors determine eligibility. A qualified blood bank must assess each donor.'
    },
    {
        title: 'After receiving blood',
        text: 'A blood recipient may support future donation if medically eligible. Others can help by encouraging eligible donors.'
    }
];

awareness.forEach(item => {

    const details = element('details', undefined, 'awareness-item');

    details.append(
        element('summary', item.title),
        element('p', item.text)
    );

    $('awarenessContent').append(details);
});

/* ======================================
   9. COMMUNITY & DONATION CAMPS
====================================== */

const camps = [
    {
        name: 'Campus LifeSaver Camp',
        location: 'College Campus — fictional',
        date: 'Sample upcoming event'
    },
    {
        name: 'Community Blood Drive',
        location: 'Community Centre — fictional',
        date: 'Sample upcoming event'
    }
];

camps.forEach(camp => {

    $('campResults').append(makeCard(
        camp.name,
        [
            camp.location,
            camp.date,
            'Illustrative camp — not a confirmed event'
        ]
    ));
});

function renderCommunity() {

    const output = $('communityRequests');

    output.replaceChildren();

    const requests = readArray(STORAGE.requests);

    if (!requests.length) {
        output.append(element(
            'p',
            'No locally created demo blood requests yet.'
        ));
        return;
    }

    requests.slice().reverse().forEach(request => {

        if (!request || !GROUPS.includes(request.group)) return;

        output.append(makeCard(
            request.group + ' Blood Request — Demo',
            [
                'Sample name: ' + request.name,
                'Sample hospital: ' + request.hospital,
                'Created: ' + request.date
            ]
        ));
    });
}

/* CHAIN OF LIFE */

function updatePledge() {

    const pledged = readData(STORAGE.pledge, false) === true;

    $('pledgeStatus').textContent = pledged
        ? 'Your voluntary LifeSaver pledge is saved on this device.'
        : 'Every eligible donor can make a difference.';

    $('takePledge').disabled = pledged;

    $('takePledge').textContent = pledged
        ? 'Pledge Taken ✓'
        : 'I Take the Pledge';
}

$('takePledge').addEventListener('click', () => {

    if (!saveData(STORAGE.pledge, true)) return;

    updatePledge();

    toast('Thank you for supporting the Chain of Life.');
});

/* ======================================
   CONTACT & PRIVACY
====================================== */

$('contactForm').addEventListener('submit', event => {

    event.preventDefault();

    event.currentTarget.reset();

    toast('Demo feedback completed. No message was transmitted.');
});

$('clearDemoData').addEventListener('click', () => {

    try {
        Object.values(STORAGE).forEach(key => {
            localStorage.removeItem(key);
        });

        renderDonors();
        renderCommunity();
        updatePledge();

        toast('LifeLink demo records cleared.');

    } catch {
        toast('Unable to clear local records.');
    }
});

/* INITIALIZATION */

$('donorResults').append(element(
    'p',
    'Choose a blood group to begin your search.'
));

console.info('LifeLink interactive demo initialized.');


/* PREMIUM INTERACTION V1 */

(() => {
    const track = $('impactTrack');
    const slides = [...track.children];
    const count = $('slideCount');

    function currentIndex() {
        const left = track.getBoundingClientRect().left;

        return slides.reduce((best, slide, index) => {
            const distance = Math.abs(
                slide.getBoundingClientRect().left - left
            );

            const bestDistance = Math.abs(
                slides[best].getBoundingClientRect().left - left
            );

            return distance < bestDistance ? index : best;
        }, 0);
    }

    function updateSlider() {
        const index = currentIndex();

        count.textContent =
            String(index + 1).padStart(2, '0') +
            ' / ' +
            String(slides.length).padStart(2, '0');
    }

    function moveSlider(direction) {
        const index =
            (currentIndex() + direction + slides.length)
            % slides.length;

        const offset =
            slides[index].getBoundingClientRect().left -
            track.getBoundingClientRect().left +
            track.scrollLeft;

        track.scrollTo({
            left: offset,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant' : 'smooth'
        });
    }

    $('slidePrev').addEventListener('click', () => moveSlider(-1));
    $('slideNext').addEventListener('click', () => moveSlider(1));

    track.addEventListener('scroll', updateSlider, {passive:true});

    track.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            moveSlider(1);
        }

        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            moveSlider(-1);
        }
    });

    function updateProgress() {
        const total =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = total > 0
            ? Math.max(0, Math.min(100, window.scrollY / total * 100))
            : 0;

        $('scrollProgress').style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgress, {passive:true});
    window.addEventListener('resize', updateProgress);
    updateProgress();

    const links = [...navigation.querySelectorAll('a[href^="#"]')];

    links.forEach(link => {
        link.addEventListener('click', () => {
            links.forEach(item => item.classList.remove('nav-active'));
            link.classList.add('nav-active');
        });
    });

    console.info('LifeLink premium interactions initialized.');
})();


/* MANUAL HOSPITAL SEARCH V1 */

(() => {

    const form = $('manualHospitalForm');
    const input = $('manualLocation');
    const button = $('manualHospitalSearch');
    const matches = $('locationMatches');
    const status = $('locationStatus');
    const gpsButton = $('locateHospitals');

    let lastSearch = 0;

    function setBusy(busy) {
        hospitalSearchBusy = busy;
        button.disabled = busy;
        gpsButton.disabled = busy;
    }

    async function searchHospitals(place) {

        if (hospitalSearchBusy) return;

        const lat = Number(place.lat);
        const lon = Number(place.lon);

        if (!Number.isFinite(lat) ||
            !Number.isFinite(lon)) {
            status.textContent = 'Invalid location.';
            return;
        }

        const radius = Number(
            $('hospitalRadius').value
        );

        setBusy(true);
        matches.replaceChildren();
        $('hospitalResults').replaceChildren();

        status.textContent =
            'Searching hospitals near ' +
            place.display_name + '...';

        try {

            const records = await fetchNearbyHospitals(
                lat, lon, radius
            );

            renderRealHospitals(
                records, lat, lon, radius
            );

            status.textContent =
                place.display_name + ' — ' +
                status.textContent;

        } catch (error) {

            status.textContent =
                'Hospital search failed: ' + error.message;

            $('hospitalResults').append(
                hospitalLink(
                    'Search Hospitals on Google Maps',
                    'https://www.google.com/maps/search/?api=1&query=' +
                    encodeURIComponent(
                        'hospitals near ' + lat + ',' + lon
                    ),
                    'primary-btn'
                )
            );

        } finally {
            setBusy(false);
        }
    }

    form.addEventListener('submit', async event => {

        event.preventDefault();

        if (hospitalSearchBusy) return;

        const query = input.value.trim();

        if (query.length < 2) {
            status.textContent =
                'Enter a valid village, city or PIN code.';
            return;
        }

        if (Date.now() - lastSearch < 1500) {
            status.textContent =
                'Please wait before searching again.';
            return;
        }

        lastSearch = Date.now();

        setBusy(true);
        matches.replaceChildren();
        $('hospitalResults').replaceChildren();

        status.textContent = 'Finding your location...';

        const controller = new AbortController();

        const timer = setTimeout(
            () => controller.abort(), 15000
        );

        try {

            const url =
                'https://nominatim.openstreetmap.org/search?' +
                new URLSearchParams({
                    q: query,
                    format: 'jsonv2',
                    countrycodes: 'in',
                    limit: '5'
                });

            const response = await fetch(url, {
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error('Location service unavailable');
            }

            const places = await response.json();

            if (!Array.isArray(places)) {
                throw new Error('Invalid response');
            }

            if (!places.length) {

                status.textContent =
                    'Location not found. Try adding district or state.';

                return;
            }

            status.textContent =
                'Select your correct location below.';

            places.forEach(place => {

                const option = element(
                    'button',
                    place.display_name,
                    'location-option'
                );

                option.type = 'button';

                option.addEventListener('click', () => {
                    searchHospitals(place);
                });

                matches.append(option);
            });

        } catch {

            status.textContent =
                'Location search unavailable. Please retry or use Maps.';

            matches.append(
                hospitalLink(
                    'Search on Google Maps',
                    'https://www.google.com/maps/search/?api=1&query=' +
                    encodeURIComponent(
                        'hospitals near ' + query
                    ),
                    'secondary-btn'
                )
            );

        } finally {

            clearTimeout(timer);
            setBusy(false);
        }
    });

    gpsButton.addEventListener('click', () => {
        matches.replaceChildren();
    });

})();


function openAmbulanceMap(location) {
    const query = encodeURIComponent(
        "ambulance services near " + location
    );
    window.location.href =
        "https://www.google.com/maps/search/?api=1&query=" + query;
}

function searchRealAmbulance() {
    const location = document
        .getElementById("realAmbulanceLocation")
        .value.trim();

    if (!location) {
        alert("Enter your village, city or PIN code.");
        return;
    }

    openAmbulanceMap(location + ", India");
}

function findRealAmbulance() {
    const status = document.getElementById(
        "ambulanceGpsStatus"
    );

    if (!navigator.geolocation) {
        status.textContent =
            "GPS unavailable. Enter location manually.";
        return;
    }

    status.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        function(position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            status.textContent = "Opening nearby services...";
            openAmbulanceMap(lat + "," + lon);
        },
        function() {
            status.textContent =
                "Location unavailable. Search manually or call 108.";
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

