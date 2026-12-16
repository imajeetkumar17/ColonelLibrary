document.addEventListener("DOMContentLoaded", () => {
    // Update this number with your WhatsApp number (country code + number, no + or spaces)
    const WHATSAPP_NUMBER = "919899182903";
    const MAX_FILE_BYTES = 20 * 1024 * 1024; // 20 MB limit

    const form = document.getElementById("libraryRegistrationForm");

    const INDIA_LOCATIONS = {
        "Andhra Pradesh": {
            districts: ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool", "NTR", "Prakasam", "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
            cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Rajahmundry", "Kakinada", "Anantapur"]
        },
        "Arunachal Pradesh": {
            districts: ["Anjaw", "Changlang", "East Kameng", "East Siang", "Itanagar Capital Complex", "Lohit", "Lower Subansiri", "Papum Pare", "Tawang", "Tirap", "Upper Subansiri", "West Kameng", "West Siang"],
            cities: ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro", "Bomdila", "Tezu"]
        },
        "Assam": {
            districts: ["Barpeta", "Bongaigaon", "Cachar", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Goalpara", "Golaghat", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Kokrajhar", "Lakhimpur", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "Tinsukia"],
            cities: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon"]
        },
        "Bihar": {
            districts: ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
            cities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah", "Begusarai", "Katihar", "Munger", "Chhapra", "Hajipur"]
        },
        "Chhattisgarh": {
            districts: ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Korba", "Koriya", "Mahasamund", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sukma", "Surajpur", "Surguja"],
            cities: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon", "Raigarh", "Jagdalpur", "Ambikapur"]
        },
        "Goa": {
            districts: ["North Goa", "South Goa"],
            cities: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Bicholim"]
        },
        "Gujarat": {
            districts: ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"],
            cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Junagadh", "Anand", "Navsari", "Morbi", "Bharuch"]
        },
        "Haryana": {
            districts: ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
            cities: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal", "Sonipat", "Panchkula", "Rewari", "Jhajjar"]
        },
        "Himachal Pradesh": {
            districts: ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
            cities: ["Shimla", "Dharamshala", "Solan", "Mandi", "Palampur", "Baddi", "Nahan", "Una", "Kullu", "Hamirpur"]
        },
        "Jharkhand": {
            districts: ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"],
            cities: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro Steel City", "Deoghar", "Hazaribagh", "Giridih", "Ramgarh"]
        },
        "Karnataka": {
            districts: ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayapura", "Yadgir"],
            cities: ["Bengaluru", "Mysuru", "Hubballi-Dharwad", "Mangaluru", "Belagavi", "Kalaburagi", "Davanagere", "Ballari", "Shivamogga", "Tumakuru", "Udupi"]
        },
        "Kerala": {
            districts: ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
            cities: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Kannur", "Alappuzha", "Palakkad", "Kottayam"]
        },
        "Madhya Pradesh": {
            districts: ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
            cities: ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam", "Rewa", "Katni", "Singrauli"]
        },
        "Maharashtra": {
            districts: ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
            cities: ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur", "Kolhapur", "Amravati", "Navi Mumbai", "Sangli", "Jalgaon"]
        },
        "Manipur": {
            districts: ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
            cities: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur", "Ukhrul"]
        },
        "Meghalaya": {
            districts: ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
            cities: ["Shillong", "Tura", "Jowai", "Nongstoin", "Williamnagar"]
        },
        "Mizoram": {
            districts: ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"],
            cities: ["Aizawl", "Lunglei", "Champhai", "Saiha", "Kolasib"]
        },
        "Nagaland": {
            districts: ["Chümoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyü", "Tuensang", "Wokha", "Zünheboto"],
            cities: ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha", "Zünheboto"]
        },
        "Odisha": {
            districts: ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
            cities: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore", "Bhadrak", "Baripada"]
        },
        "Punjab": {
            districts: ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Mohali", "Muktsar", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Tarn Taran"],
            cities: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Hoshiarpur", "Pathankot", "Moga", "Batala"]
        },
        "Rajasthan": {
            districts: ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"],
            cities: ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar", "Bharatpur", "Sikar", "Pali", "Sri Ganganagar"]
        },
        "Sikkim": {
            districts: ["Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng"],
            cities: ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Rangpo"]
        },
        "Tamil Nadu": {
            districts: ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
            cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Tiruppur", "Vellore", "Erode", "Thoothukudi", "Thanjavur"]
        },
        "Telangana": {
            districts: ["Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal–Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"],
            cities: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam", "Mahabubnagar", "Nalgonda"]
        },
        "Tripura": {
            districts: ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
            cities: ["Agartala", "Udaipur", "Dharmanagar", "Kailashahar", "Belonia"]
        },
        "Uttar Pradesh": {
            districts: ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
            cities: ["Lucknow", "Kanpur", "Ghaziabad", "Noida", "Greater Noida", "Agra", "Varanasi", "Meerut", "Prayagraj", "Bareilly", "Aligarh", "Moradabad", "Saharanpur", "Gorakhpur", "Ayodhya", "Jhansi", "Mathura", "Shahjahanpur", "Hardoi", "Firozabad", "Muzaffarnagar", "Rampur", "Hapur", "Bulandshahr"]
        },
        "Uttarakhand": {
            districts: ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
            cities: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur", "Rishikesh", "Nainital", "Almora"]
        },
        "West Bengal": {
            districts: ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"],
            cities: ["Kolkata", "Howrah", "Asansol", "Siliguri", "Durgapur", "Bardhaman", "Malda", "Baharampur", "Kharagpur", "Haldia"]
        },
        "Andaman and Nicobar Islands": {
            districts: ["Nicobar", "North and Middle Andaman", "South Andaman"],
            cities: ["Port Blair", "Diglipur", "Mayabunder", "Rangat"]
        },
        "Chandigarh": {
            districts: ["Chandigarh"],
            cities: ["Chandigarh", "Manimajra"]
        },
        "Dadra and Nagar Haveli and Daman and Diu": {
            districts: ["Dadra and Nagar Haveli", "Daman", "Diu"],
            cities: ["Silvassa", "Daman", "Diu"]
        },
        "Delhi": {
            districts: ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
            cities: ["New Delhi", "Delhi", "Dwarka", "Rohini", "Saket", "Karol Bagh", "Laxmi Nagar", "Janakpuri", "Pitampura"]
        },
        "Jammu and Kashmir": {
            districts: ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
            cities: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Kathua", "Udhampur", "Sopore"]
        },
        "Ladakh": {
            districts: ["Kargil", "Leh"],
            cities: ["Leh", "Kargil", "Diskit"]
        },
        "Lakshadweep": {
            districts: ["Lakshadweep"],
            cities: ["Kavaratti", "Agatti", "Minicoy", "Amini"]
        },
        "Puducherry": {
            districts: ["Karaikal", "Mahe", "Puducherry", "Yanam"],
            cities: ["Puducherry", "Karaikal", "Yanam", "Mahe"]
        }
    };

    function fillStates(selectEl) {
        if (!selectEl) return;
        selectEl.innerHTML = '<option value="">Select State / UT</option>';
        Object.keys(INDIA_LOCATIONS).forEach((state) => {
            const opt = document.createElement("option");
            opt.value = state;
            opt.textContent = state;
            selectEl.appendChild(opt);
        });
    }

    function syncDistrictAndCity(stateVal, distSelect, cityInput, cityList, chosenDistrict = "") {
        distSelect.innerHTML = "";
        cityList.innerHTML = "";

        if (!stateVal || !INDIA_LOCATIONS[stateVal]) {
            distSelect.innerHTML = '<option value="">Select State first</option>';
            distSelect.disabled = true;
            cityInput.value = "";
            cityInput.disabled = true;
            return;
        }

        const { districts, cities } = INDIA_LOCATIONS[stateVal];
        const firstOpt = document.createElement("option");
        firstOpt.value = "";
        firstOpt.textContent = "Select District";
        distSelect.appendChild(firstOpt);

        districts.forEach((d) => {
            const opt = document.createElement("option");
            opt.value = d;
            opt.textContent = d;
            if (d === chosenDistrict) opt.selected = true;
            distSelect.appendChild(opt);
        });
        distSelect.disabled = false;

        Array.from(new Set([...cities, ...districts])).forEach((place) => {
            const opt = document.createElement("option");
            opt.value = place;
            cityList.appendChild(opt);
        });
        cityInput.disabled = false;
    }

    const presState = document.getElementById("presState");
    const presDistrict = document.getElementById("presDistrict");
    const presCity = document.getElementById("presCity");
    const presCityList = document.getElementById("presCityList");

    const permState = document.getElementById("permState");
    const permDistrict = document.getElementById("permDistrict");
    const permCity = document.getElementById("permCity");
    const permCityList = document.getElementById("permCityList");

    fillStates(presState);
    fillStates(permState);

    const sameAddressCheck = document.getElementById("sameAddressCheck");
    const addrPairs = [
        ["presHouse", "permHouse"],
        ["presStreet", "permStreet"],
        ["presLandmark", "permLandmark"],
        ["presCity", "permCity"],
        ["presPin", "permPin"]
    ];

    function copyPresentToPermanent() {
        if (!sameAddressCheck || !sameAddressCheck.checked) return;
        permState.value = presState.value;
        syncDistrictAndCity(presState.value, permDistrict, permCity, permCityList, presDistrict.value);
        addrPairs.forEach(([a, b]) => {
            document.getElementById(b).value = document.getElementById(a).value;
        });
    }

    presState.addEventListener("change", () => {
        presCity.value = "";
        syncDistrictAndCity(presState.value, presDistrict, presCity, presCityList);
        copyPresentToPermanent();
    });

    permState.addEventListener("change", () => {
        permCity.value = "";
        syncDistrictAndCity(permState.value, permDistrict, permCity, permCityList);
    });

    presDistrict.addEventListener("change", copyPresentToPermanent);
    sameAddressCheck.addEventListener("change", copyPresentToPermanent);
    addrPairs.forEach(([a]) => document.getElementById(a).addEventListener("input", copyPresentToPermanent));

    // File uploads + 20 MB limit check
    const DEFAULT_AVATAR_SVG =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">' +
            '<rect width="140" height="140" fill="#e6f2ee"/>' +
            '<text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#2f6f5e" font-family="sans-serif" font-size="16" font-weight="600">Photo</text>' +
            "</svg>"
        );

    const profilePhoto = document.getElementById("profilePhoto");
    const profilePreview = document.getElementById("profilePreview");
    const govIdFile = document.getElementById("govIdFile");
    const fileSizeError = document.getElementById("fileSizeError");

    if (profilePreview && (!profilePreview.src || profilePreview.src.includes("via.placeholder.com"))) {
        profilePreview.src = DEFAULT_AVATAR_SVG;
    }

    let idDataUrl = "";
    let idMime = "";

    function checkFileSizes() {
        const pFile = profilePhoto.files[0];
        const iFile = govIdFile.files[0];
        const errs = [];

        if (pFile && pFile.size > MAX_FILE_BYTES) {
            errs.push(`Profile photo "${pFile.name}" is over 20 MB.`);
        }
        if (iFile && iFile.size > MAX_FILE_BYTES) {
            errs.push(`ID file "${iFile.name}" is over 20 MB.`);
        }
        fileSizeError.textContent = errs.join(" ");
        return errs.length === 0;
    }

    profilePhoto.addEventListener("change", () => {
        const file = profilePhoto.files[0];
        if (!file) return;
        if (!checkFileSizes()) {
            profilePhoto.value = "";
            profilePreview.src = DEFAULT_AVATAR_SVG;
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            profilePreview.src = reader.result;
        };
        reader.readAsDataURL(file);
    });

    govIdFile.addEventListener("change", () => {
        const file = govIdFile.files[0];
        if (!file) {
            idDataUrl = "";
            idMime = "";
            checkFileSizes();
            return;
        }
        if (!checkFileSizes()) {
            govIdFile.value = "";
            idDataUrl = "";
            idMime = "";
            return;
        }
        idMime = file.type;
        const reader = new FileReader();
        reader.onload = () => {
            idDataUrl = reader.result;
        };
        reader.readAsDataURL(file);
    });

    // Customizable slot (7:00 AM - 11:00 PM)
    const planSelect = document.getElementById("planSelect");
    const customPlanBox = document.getElementById("customPlanBox");
    const customHours = document.getElementById("customHours");
    const customFromTime = document.getElementById("customFromTime");
    const customToTime = document.getElementById("customToTime");
    const customSlotSummary = document.getElementById("customSlotSummary");
    const customPlanError = document.getElementById("customPlanError");

    const MIN_MINS = 7 * 60;
    const MAX_MINS = 23 * 60;

    function toMins(val) {
        if (!val || !val.includes(":")) return null;
        const [h, m] = val.split(":").map(Number);
        return h * 60 + m;
    }

    function toHHMM(mins) {
        return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
    }

    function to12Hr(mins) {
        const h24 = Math.floor(mins / 60);
        const m = mins % 60;
        const suffix = h24 >= 12 ? "PM" : "AM";
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
    }

    function validateSlot() {
        if (planSelect.value !== "Customizable Plan") {
            customPlanError.textContent = "";
            return true;
        }
        const hrs = Number(customHours.value);
        const fMins = toMins(customFromTime.value);
        const tMins = toMins(customToTime.value);

        if (!hrs) {
            customPlanError.textContent = "Please choose hours (4, 5, 8, or 12).";
            return false;
        }
        if (fMins === null || tMins === null) {
            customPlanError.textContent = "Please select From and To times between 7:00 AM and 11:00 PM.";
            return false;
        }
        if (fMins < MIN_MINS || tMins > MAX_MINS || tMins <= fMins) {
            customPlanError.textContent = "Time must stay between 7:00 AM and 11:00 PM, and To must be after From.";
            return false;
        }
        if ((tMins - fMins) / 60 !== hrs) {
            customPlanError.textContent = `Selected duration must match ${hrs} hours exactly.`;
            return false;
        }
        customPlanError.textContent = "";
        customSlotSummary.innerHTML = `Slot: <strong>${to12Hr(fMins)} to ${to12Hr(tMins)}</strong> (${hrs} Hours, 7:00 AM – 11:00 PM).`;
        return true;
    }

    planSelect.addEventListener("change", () => {
        const isCustom = planSelect.value === "Customizable Plan";
        customPlanBox.hidden = !isCustom;
        customHours.required = isCustom;
        customFromTime.required = isCustom;
        customToTime.required = isCustom;
        validateSlot();
    });

    function autoFillToTime() {
        const hrs = Number(customHours.value);
        const fMins = toMins(customFromTime.value);
        if (hrs && fMins !== null && fMins + hrs * 60 <= MAX_MINS) {
            customToTime.value = toHHMM(fMins + hrs * 60);
        }
        validateSlot();
    }

    customHours.addEventListener("change", autoFillToTime);
    customFromTime.addEventListener("input", autoFillToTime);
    customToTime.addEventListener("input", validateSlot);

    // Agreement, Preview, Print Form, WhatsApp Enquiry, Edit, Clear All & Submit
    const agreementCheck = document.getElementById("agreementCheck");
    const previewBtn = document.getElementById("previewBtn");
    const downloadBtn = document.getElementById("downloadBtn");
    const downloadFromPreviewBtn = document.getElementById("downloadFromPreviewBtn");
    const whatsappEnquiryBtn = document.getElementById("whatsappEnquiryBtn");
    const editBtn = document.getElementById("editBtn");
    const editFromPreviewBtn = document.getElementById("editFromPreviewBtn");
    const clearAllBtn = document.getElementById("clearAllBtn");
    const previewPanel = document.getElementById("previewPanel");
    const previewContent = document.getElementById("previewContent");
    const actionHint = document.getElementById("actionHint");
    const submitMessage = document.getElementById("submitMessage");

    function refreshAgreementState() {
        const ok = Boolean(agreementCheck.checked);
        previewBtn.disabled = !ok;
        downloadBtn.disabled = !ok;
        if (!ok) previewPanel.hidden = true;
        actionHint.textContent = ok
            ? "Agreement checked. Preview or Print Form now, or send via WhatsApp Enquiry."
            : "Check the rules agreement box to enable Preview and Print Form before submitting.";
    }

    agreementCheck.addEventListener("change", refreshAgreementState);
    refreshAgreementState();

    function getPlanSummary() {
        if (planSelect.value === "Customizable Plan") {
            const hrs = customHours.value || "-";
            const f = toMins(customFromTime.value) !== null ? to12Hr(toMins(customFromTime.value)) : "-";
            const t = toMins(customToTime.value) !== null ? to12Hr(toMins(customToTime.value)) : "-";
            return `Customizable (${hrs} hrs: ${f} to ${t})`;
        }
        return planSelect.value;
    }

    function esc(text) {
        return String(text || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function buildPreview(forPrint = false) {
        const v = (id) => (document.getElementById(id)?.value || "").trim();
        const fullName = `${v("firstName")} ${v("lastName")}`.trim() || "Student";
        const photoFileName = profilePhoto.files[0]?.name || "Profile Photo";
        const idType = v("govIdType");
        const idFileName = govIdFile.files[0]?.name || "ID File";

        const presAddr = [v("presHouse"), v("presStreet"), v("presLandmark"), v("presCity"), v("presDistrict"), v("presState"), v("presPin")].filter(Boolean).join(", ");
        const permAddr = [v("permHouse"), v("permStreet"), v("permLandmark"), v("permCity"), v("permDistrict"), v("permState"), v("permPin")].filter(Boolean).join(", ");

        const items = [
            ["Name", fullName],
            ["Guardian", `${v("guardianRelation")}: ${v("guardianName")}`],
            ["Date of Birth", v("dob")],
            ["Gender", v("gender")],
            ["Mobile", v("mobileNumber")],
            ["Email", v("emailAddress")],
            ["ID Type", idType],
            ["Vehicle", v("vehicleType") ? `${v("vehicleType")} (${v("vehicleNumber") || "N/A"})` : "None"],
            ["Present Address", presAddr],
            ["Permanent Address", permAddr],
            ["Qualification", v("qualification")],
            ["Joining Purpose", v("studyPurpose")],
            ["Plan", getPlanSummary()]
        ];

        let idBlock = "";
        if (idDataUrl && idMime.startsWith("image/")) {
            idBlock = `
                <div class="pdf-id-wrap">
                    <h4>Uploaded ID (${esc(idType)} — ${esc(idFileName)})</h4>
                    <img src="${idDataUrl}" alt="Uploaded ID" class="pdf-id-img">
                </div>
            `;
        } else if (idDataUrl && idMime === "application/pdf") {
            const pdfView = forPrint
                ? `<p>Uploaded PDF Document: ${esc(idFileName)}</p>`
                : `<iframe src="${idDataUrl}" title="Uploaded ID PDF"></iframe>`;
            idBlock = `
                <div class="pdf-id-wrap">
                    <h4>Uploaded ID (${esc(idType)} — ${esc(idFileName)})</h4>
                    <div class="pdf-id-note">
                        <strong>PDF File:</strong> ${esc(idFileName)}
                        ${pdfView}
                    </div>
                </div>
            `;
        }

        const safePhotoSrc = profilePreview.src && !profilePreview.src.includes("via.placeholder.com")
            ? profilePreview.src
            : DEFAULT_AVATAR_SVG;

        previewContent.innerHTML = `
            <div class="pdf-sheet" id="pdfSheet" style="background:#ffffff;color:#17253b;">
                <div class="pdf-head">
                    <img src="${safePhotoSrc}" alt="Profile Photo" class="pdf-avatar">
                    <div>
                        <h4>${esc(fullName)}</h4>
                        <span>Colonel's Library &amp; Study Circle</span>
                        <span>Photo File: ${esc(photoFileName)}</span>
                    </div>
                </div>
                <div class="pdf-grid">
                    ${items.map(([k, val]) => `<div class="pdf-row"><strong>${esc(k)}:</strong> ${esc(val || "-")}</div>`).join("")}
                </div>
                ${idBlock}
                <div class="pdf-agree">Agreed to all library rules and regulations.</div>
            </div>
        `;
    }

    function isFormReady() {
        if (!checkFileSizes()) {
            fileSizeError.scrollIntoView({ behavior: "smooth", block: "center" });
            return false;
        }
        if (!form.checkValidity()) {
            form.reportValidity();
            return false;
        }
        if (!validateSlot()) {
            customPlanError.scrollIntoView({ behavior: "smooth", block: "center" });
            return false;
        }
        return true;
    }

    previewBtn.addEventListener("click", () => {
        if (!agreementCheck.checked || !isFormReady()) return;
        buildPreview(false);
        previewPanel.hidden = false;
        previewPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    function printRegistrationSheet(onDone) {
        if (!agreementCheck.checked || !isFormReady()) return;

        buildPreview(true);
        previewPanel.hidden = false;
        previewPanel.style.display = "block";

        const sheet = document.getElementById("pdfSheet");
        if (sheet) {
            sheet.scrollIntoView({ behavior: "instant", block: "start" });
        }

        let finished = false;
        const finishPrint = () => {
            if (finished) return;
            finished = true;
            window.removeEventListener("afterprint", finishPrint);
            buildPreview(false);
            if (typeof onDone === "function") onDone();
        };

        window.addEventListener("afterprint", finishPrint);

        setTimeout(() => {
            window.print();
            setTimeout(finishPrint, 800);
        }, 150);
    }

    downloadBtn.addEventListener("click", () => printRegistrationSheet());
    downloadFromPreviewBtn.addEventListener("click", () => printRegistrationSheet());

    whatsappEnquiryBtn.addEventListener("click", () => {
        const v = (id) => (document.getElementById(id)?.value || "").trim();
        const text = [
            "Hello Colonel's Library & Study Circle,",
            "Seat / Admission Enquiry:",
            `Name: ${`${v("firstName")} ${v("lastName")}`.trim() || "-"}`,
            `Mobile: ${v("mobileNumber") || "-"}`,
            `Email: ${v("emailAddress") || "-"}`,
            `Plan: ${getPlanSummary() || "-"}`,
            `Purpose: ${v("studyPurpose") || "-"}`
        ].join("\n");

        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
    });

    function focusFirstEditableField() {
        previewPanel.hidden = true;
        const firstInput = form.querySelector("input:not([type='hidden']), select, textarea");
        if (firstInput) {
            firstInput.scrollIntoView({ behavior: "smooth", block: "center" });
            firstInput.focus();
        }
    }

    editBtn.addEventListener("click", focusFirstEditableField);
    if (editFromPreviewBtn) {
        editFromPreviewBtn.addEventListener("click", focusFirstEditableField);
    }

    clearAllBtn.addEventListener("click", () => {
        form.reset();
        idDataUrl = "";
        idMime = "";
        fileSizeError.textContent = "";
        customPlanError.textContent = "";
        customPlanBox.hidden = true;
        previewPanel.hidden = true;
        previewContent.innerHTML = "";
        submitMessage.textContent = "";
        profilePreview.src = DEFAULT_AVATAR_SVG;
        syncDistrictAndCity("", presDistrict, presCity, presCityList);
        syncDistrictAndCity("", permDistrict, permCity, permCityList);
        refreshAgreementState();
    });

    function saveLocalDeviceRecord(payload) {
        try {
            const key = "colonels_library_local_submissions";
            const existing = JSON.parse(localStorage.getItem(key) || "[]");
            existing.push(payload);
            localStorage.setItem(key, JSON.stringify(existing));
        } catch (_err) {
            // Local storage limit ya restriction aaye tab bhi print chale
        }
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!isFormReady()) return;

        const v = (id) => (document.getElementById(id)?.value || "").trim();
        const localRecord = {
            submittedAt: new Date().toISOString(),
            firstName: v("firstName"),
            lastName: v("lastName"),
            mobileNumber: v("mobileNumber"),
            emailAddress: v("emailAddress"),
            govIdType: v("govIdType"),
            photoName: profilePhoto.files[0]?.name || "",
            idFileName: govIdFile.files[0]?.name || "",
            plan: getPlanSummary()
        };

        saveLocalDeviceRecord(localRecord);
        submitMessage.textContent = "Aapka form submit ke liye taiyar hai — Print dialog khul raha hai...";

        printRegistrationSheet(() => {
            submitMessage.textContent = "Form print / PDF save ke liye bhej diya gaya hai (local record save ho gaya hai).";
        });
    });
});
