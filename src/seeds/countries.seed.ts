import { Country } from "src/modules/countries/entities/country.entity";
import { DataSource } from "typeorm";

const listCountries = [
    {
        name: "Afghanistan",
        es_name: "Afganistán",
        isActive: false
    },
    {
        name: "Albania",
        es_name: "Albania",
        isActive: false
    },
    {
        name: "Algeria",
        es_name: "Algeria",
        isActive: false
    },
    {
        name: "American Samoa",
        es_name: "Samoa Americana",
        isActive: false
    },
    {
        name: "Andorra",
        es_name: "Andorra",
        isActive: false
    },
    {
        name: "Angola",
        es_name: "Angola",
        isActive: false
    },
    {
        name: "Anguilla",
        es_name: "Anguilla",
        isActive: false
    },
    {
        name: "Antarctica",
        es_name: "Antártida",
        isActive: false
    },
    {
        name: "Antigua and Barbuda",
        es_name: "Antigua y Barbuda",
        isActive: false
    },
    {
        name: "Argentina",
        es_name: "Argentina",
        isActive: false
    },
    {
        name: "Armenia",
        es_name: "Armenia",
        isActive: false
    },
    {
        name: "Aruba",
        es_name: "Aruba",
        isActive: false
    },
    {
        name: "Australia",
        es_name: "Australia",
        isActive: false
    },
    {
        name: "Austria",
        es_name: "Austria",
        isActive: false
    },
    {
        name: "Azerbaijan",
        es_name: "Azerbaiyán",
        isActive: false
    },
    {
        name: "Bahamas",
        es_name: "Bahamas",
        isActive: false
    },
    {
        name: "Bahrain",
        es_name: "Bahrein",
        isActive: false
    },
    {
        name: "Bangladesh",
        es_name: "Bangladesh",
        isActive: false
    },
    {
        name: "Barbados",
        es_name: "Barbados",
        isActive: false
    },
    {
        name: "Belarus",
        es_name: "Bielorrusia",
        isActive: false
    },
    {
        name: "Belgium",
        es_name: "Bélgica",
        isActive: false
    },
    {
        name: "Belize",
        es_name: "Belice",
        isActive: false
    },
    {
        name: "Benin",
        es_name: "Benín",
        isActive: false
    },
    {
        name: "Bermuda",
        es_name: "Bermuda",
        isActive: false
    },
    {
        name: "Bhutan",
        es_name: "Bután",
        isActive: false
    },
    {
        name: "Bolivia",
        es_name: "Bolivia",
        isActive: false
    },
    {
        name: "Bosnia and Herzegovina",
        es_name: "Bosnia-Herzegovina",
        isActive: false
    },
    {
        name: "Botswana",
        es_name: "Botswana",
        isActive: false
    },
    {
        name: "Brazil",
        es_name: "Brasil",
        isActive: false
    },
    {
        name: "Brunei Darussalam",
        es_name: "Brunei",
        isActive: false
    },
    {
        name: "Bulgaria",
        es_name: "Bulgaria",
        isActive: false
    },
    {
        name: "Burkina Faso",
        es_name: "Burkina Faso",
        isActive: false
    },
    {
        name: "Burundi",
        es_name: "Burundi",
        isActive: false
    },
    {
        name: "Cambodia",
        es_name: "Camboya",
        isActive: false
    },
    {
        name: "Cameroon",
        es_name: "Camerún",
        isActive: false
    },
    {
        name: "Canada",
        es_name: "Canadá",
        isActive: false
    },
    {
        name: "Cape Verde",
        es_name: "Cabo Verde",
        isActive: false
    },
    {
        name: "Cayman Islands",
        es_name: "Islas Caimán",
        isActive: false
    },
    {
        name: "Central African Republic",
        es_name: "República Centroafricana",
        isActive: false
    },
    {
        name: "Chad",
        es_name: "Chad",
        isActive: false
    },
    {
        name: "Chile",
        es_name: "Chile",
        isActive: false
    },
    {
        name: "China",
        es_name: "China",
        isActive: false
    },
    {
        name: "Christmas Island",
        es_name: "Isla de Navidad",
        isActive: false
    },
    {
        name: "Cocos (Keeling) Islands",
        es_name: "Islas Cocos",
        isActive: false
    },
    {
        name: "Colombia",
        es_name: "Colombia",
        isActive: false
    },
    {
        name: "Comoros",
        es_name: "Comores",
        isActive: false
    },
    {
        name: "Congo",
        es_name: "República del Congo",
        isActive: false
    },
    {
        name: "Congo, The Democratic Republic of the",
        es_name: "República Democrática del Congo",
        isActive: false
    },
    {
        name: "Cook Islands",
        es_name: "Islas Cook",
        isActive: false
    },
    {
        name: "Costa Rica",
        es_name: "Costa Rica",
        isActive: false
    },
    {
        name: "Cote D'Ivoire",
        es_name: "Costa de Marfíl",
        isActive: false
    },
    {
        name: "Croatia",
        es_name: "Croacia",
        isActive: false
    },
    {
        name: "Cuba",
        es_name: "Cuba",
        isActive: false
    },
    {
        name: "Cyprus",
        es_name: "Chipre",
        isActive: false
    },
    {
        name: "Czech Republic",
        es_name: "República Checa",
        isActive: false
    },
    {
        name: "Denmark",
        es_name: "Dinamarca",
        isActive: false
    },
    {
        name: "Djibouti",
        es_name: "Djibouti",
        isActive: false
    },
    {
        name: "Dominica",
        es_name: "Dominica",
        isActive: false
    },
    {
        name: "Dominican Republic",
        es_name: "República Dominicana",
        isActive: false
    },
    {
        name: "Ecuador",
        es_name: "Ecuador",
        isActive: false
    },
    {
        name: "Egypt",
        es_name: "Egipto",
        isActive: false
    },
    {
        name: "El Salvador",
        es_name: "El Salvador",
        isActive: false
    },
    {
        name: "Equatorial Guinea",
        es_name: "Guinea Ecuatorial",
        isActive: false
    },
    {
        name: "Eritrea",
        es_name: "Eritrea",
        isActive: false
    },
    {
        name: "Estonia",
        es_name: "Estonia",
        isActive: false
    },
    {
        name: "Ethiopia",
        es_name: "Etiopía",
        isActive: false
    },
    {
        name: "Falkland Islands (Malvinas)",
        es_name: "Islas Malvinas",
        isActive: false
    },
    {
        name: "Faroe Islands",
        es_name: "Islas Feroe",
        isActive: false
    },
    {
        name: "Fiji",
        es_name: "Fiji",
        isActive: false
    },
    {
        name: "Finland",
        es_name: "Finlandia",
        isActive: false
    },
    {
        name: "France",
        es_name: "Francia",
        isActive: false
    },
    {
        name: "French Guiana",
        es_name: "Guyana Francesa",
        isActive: false
    },
    {
        name: "French Polynesia",
        es_name: "Polinesia Francesa",
        isActive: false
    },
    {
        name: "French Southern Territories",
        es_name: "Tierras Australes y Antárticas Francesas",
        isActive: false
    },
    {
        name: "Gabon",
        es_name: "Gabón",
        isActive: false
    },
    {
        name: "Gambia",
        es_name: "Gambia",
        isActive: false
    },
    {
        name: "Georgia",
        es_name: "Georgia",
        isActive: false
    },
    {
        name: "Germany",
        es_name: "Alemania",
        isActive: false
    },
    {
        name: "Ghana",
        es_name: "Ghana",
        isActive: false
    },
    {
        name: "Gibraltar",
        es_name: "Gibraltar",
        isActive: false
    },
    {
        name: "Greece",
        es_name: "Grecia",
        isActive: false
    },
    {
        name: "Greenland",
        es_name: "Groenlandia",
        isActive: false
    },
    {
        name: "Grenada",
        es_name: "Granada",
        isActive: false
    },
    {
        name: "Guadeloupe",
        es_name: "Guadalupe",
        isActive: false
    },
    {
        name: "Guam",
        es_name: "Guam",
        isActive: false
    },
    {
        name: "Guatemala",
        es_name: "Guatemala",
        isActive: false
    },
    {
        name: "Guinea",
        es_name: "Guinea",
        isActive: false
    },
    {
        name: "Guinea-Bissau",
        es_name: "Guinea-Bissau",
        isActive: false
    },
    {
        name: "Guyana",
        es_name: "Guyana",
        isActive: false
    },
    {
        name: "Haiti",
        es_name: "Haití",
        isActive: false
    },
    {
        name: "Holy See (Vatican City State)",
        es_name: "Vaticano",
        isActive: false
    },
    {
        name: "Honduras",
        es_name: "Honduras",
        isActive: false
    },
    {
        name: "Hong Kong",
        es_name: "Hong Kong",
        isActive: false
    },
    {
        name: "Hungary",
        es_name: "Hungría",
        isActive: false
    },
    {
        name: "Iceland",
        es_name: "Islandia",
        isActive: false
    },
    {
        name: "India",
        es_name: "India",
        isActive: false
    },
    {
        name: "Indonesia",
        es_name: "Indonesia",
        isActive: false
    },
    {
        name: "Iran, Islamic Republic Of",
        es_name: "Irán",
        isActive: false
    },
    {
        name: "Iraq",
        es_name: "Iraq",
        isActive: false
    },
    {
        name: "Ireland",
        es_name: "Irlanda",
        isActive: false
    },
    {
        name: "Israel",
        es_name: "Israel",
        isActive: false
    },
    {
        name: "Italy",
        es_name: "Italia",
        isActive: false
    },
    {
        name: "Jamaica",
        es_name: "Jamaica",
        isActive: false
    },
    {
        name: "Japan",
        es_name: "Japón",
        isActive: false
    },
    {
        name: "Jordan",
        es_name: "Jordania",
        isActive: false
    },
    {
        name: "Kazakhstan",
        es_name: "Kazajstán",
        isActive: false
    },
    {
        name: "Kenya",
        es_name: "Kenia",
        isActive: false
    },
    {
        name: "Kiribati",
        es_name: "Kiribati",
        isActive: false
    },
    {
        name: "Korea, Democratic People'S Republic of",
        es_name: "Corea del Norte",
        isActive: false
    },
    {
        name: "Korea, Republic of",
        es_name: "Corea del Sur",
        isActive: false
    },
    {
        name: "Kuwait",
        es_name: "Kuwait",
        isActive: false
    },
    {
        name: "Kyrgyzstan",
        es_name: "Kirguistán",
        isActive: false
    },
    {
        name: "Lao People's Democratic Republic",
        es_name: "Laos",
        isActive: false
    },
    {
        name: "Latvia",
        es_name: "Letonia",
        isActive: false
    },
    {
        name: "Lebanon",
        es_name: "Líbano",
        isActive: false
    },
    {
        name: "Lesotho",
        es_name: "Lesotho",
        isActive: false
    },
    {
        name: "Liberia",
        es_name: "Liberia",
        isActive: false
    },
    {
        name: "Libyan Arab Jamahiriya",
        es_name: "Libia",
        isActive: false
    },
    {
        name: "Liechtenstein",
        es_name: "Liechtenstein",
        isActive: false
    },
    {
        name: "Lithuania",
        es_name: "Lituania",
        isActive: false
    },
    {
        name: "Luxembourg",
        es_name: "Luxemburgo",
        isActive: false
    },
    {
        name: "Macao",
        es_name: "Macao",
        isActive: false
    },
    {
        name: "Macedonia, The Former Yugoslav Republic of",
        es_name: "Macedonia",
        isActive: false
    },
    {
        name: "Madagascar",
        es_name: "Madagascar",
        isActive: false
    },
    {
        name: "Malawi",
        es_name: "Malawi",
        isActive: false
    },
    {
        name: "Malaysia",
        es_name: "Malasia",
        isActive: false
    },
    {
        name: "Maldives",
        es_name: "Maldivas",
        isActive: false
    },
    {
        name: "Mali",
        es_name: "Mali",
        isActive: false
    },
    {
        name: "Malta",
        es_name: "Malta",
        isActive: false
    },
    {
        name: "Marshall Islands",
        es_name: "Islas Marshall",
        isActive: false
    },
    {
        name: "Martinique",
        es_name: "Martinica",
        isActive: false
    },
    {
        name: "Mauritania",
        es_name: "Mauritania",
        isActive: false
    },
    {
        name: "Mauritius",
        es_name: "Mauricio",
        isActive: false
    },
    {
        name: "Mayotte",
        es_name: "Mayotte",
        isActive: false
    },
    {
        name: "Mexico",
        es_name: "México",
        isActive: false
    },
    {
        name: "Micronesia, Federated States of",
        es_name: "Estados Federados de Micronesia",
        isActive: false
    },
    {
        name: "Moldova, Republic of",
        es_name: "Moldavia",
        isActive: false
    },
    {
        name: "Monaco",
        es_name: "Mónaco",
        isActive: false
    },
    {
        name: "Mongolia",
        es_name: "Mongolia",
        isActive: false
    },
    {
        name: "Montserrat",
        es_name: "Montserrat",
        isActive: false
    },
    {
        name: "Morocco",
        es_name: "Marruecos",
        isActive: false
    },
    {
        name: "Mozambique",
        es_name: "Mozambique",
        isActive: false
    },
    {
        name: "Myanmar",
        es_name: "Myanmar",
        isActive: false
    },
    {
        name: "Namibia",
        es_name: "Namibia",
        isActive: false
    },
    {
        name: "Nauru",
        es_name: "Nauru",
        isActive: false
    },
    {
        name: "Nepal",
        es_name: "Nepal",
        isActive: false
    },
    {
        name: "Netherlands",
        es_name: "Holanda",
        isActive: false
    },
    {
        name: "Netherlands Antilles",
        es_name: "Antillas Holandesas",
        isActive: false
    },
    {
        name: "New Caledonia",
        es_name: "Nueva Caledonia",
        isActive: false
    },
    {
        name: "New Zealand",
        es_name: "Nueva Zelanda",
        isActive: false
    },
    {
        name: "Nicaragua",
        es_name: "Nicaragua",
        isActive: false
    },
    {
        name: "Niger",
        es_name: "Niger",
        isActive: false
    },
    {
        name: "Nigeria",
        es_name: "Nigeria",
        isActive: false
    },
    {
        name: "Niue",
        es_name: "Niue",
        isActive: false
    },
    {
        name: "Norfolk Island",
        es_name: "Islas Norfolk",
        isActive: false
    },
    {
        name: "Northern Mariana Islands",
        es_name: "Islas Marianas del Norte",
        isActive: false
    },
    {
        name: "Norway",
        es_name: "Noruega",
        isActive: false
    },
    {
        name: "Oman",
        es_name: "Omán",
        isActive: false
    },
    {
        name: "Pakistan",
        es_name: "Pakistán",
        isActive: false
    },
    {
        name: "Palau",
        es_name: "Palau",
        isActive: false
    },
    {
        name: "Palestinian Territory, Occupied",
        es_name: "Palestina",
        isActive: false
    },
    {
        name: "Panama",
        es_name: "Panamá",
        isActive: false
    },
    {
        name: "Papua New Guinea",
        es_name: "Papua Nueva Guinea",
        isActive: false
    },
    {
        name: "Paraguay",
        es_name: "Paraguay",
        isActive: false
    },
    {
        name: "Peru",
        es_name: "Perú",
        isActive: false
    },
    {
        name: "Philippines",
        es_name: "Filipinas",
        isActive: false
    },
    {
        name: "Pitcairn",
        es_name: "Pitcairn",
        isActive: false
    },
    {
        name: "Poland",
        es_name: "Polonia",
        isActive: false
    },
    {
        name: "Portugal",
        es_name: "Portugal",
        isActive: false
    },
    {
        name: "Puerto Rico",
        es_name: "Puerto Rico",
        isActive: false
    },
    {
        name: "Qatar",
        es_name: "Qatar",
        isActive: false
    },
    {
        name: "Reunion",
        es_name: "Reunión",
        isActive: false
    },
    {
        name: "Romania",
        es_name: "Rumanía",
        isActive: false
    },
    {
        name: "Russian Federation",
        es_name: "Rusia",
        isActive: false
    },
    {
        name: "Rwanda",
        es_name: "Ruanda",
        isActive: false
    },
    {
        name: "Saint Helena",
        es_name: "Santa Helena",
        isActive: false
    },
    {
        name: "Saint Kitts and Nevis",
        es_name: "San Kitts y Nevis",
        isActive: false
    },
    {
        name: "Saint Lucia",
        es_name: "Santa Lucía",
        isActive: false
    },
    {
        name: "Saint Vincent and the Grenadines",
        es_name: "San Vicente y Granadinas",
        isActive: false
    },
    {
        name: "Samoa",
        es_name: "Samoa",
        isActive: false
    },
    {
        name: "San Marino",
        es_name: "San Marino",
        isActive: false
    },
    {
        name: "Sao Tome and Principe",
        es_name: "Santo Tomé y Príncipe",
        isActive: false
    },
    {
        name: "Saudi Arabia",
        es_name: "Arabia Saudita",
        isActive: false
    },
    {
        name: "Senegal",
        es_name: "Senegal",
        isActive: false
    },
    {
        name: "Serbia and Montenegro",
        es_name: "Serbia",
        isActive: false
    },
    {
        name: "Seychelles",
        es_name: "Seychelles",
        isActive: false
    },
    {
        name: "Sierra Leone",
        es_name: "Sierra Leona",
        isActive: false
    },
    {
        name: "Singapore",
        es_name: "Singapur",
        isActive: false
    },
    {
        name: "Slovakia",
        es_name: "Eslovaquía",
        isActive: false
    },
    {
        name: "Slovenia",
        es_name: "Eslovenia",
        isActive: false
    },
    {
        name: "Solomon Islands",
        es_name: "Islas Salomón",
        isActive: false
    },
    {
        name: "Somalia",
        es_name: "Somalia",
        isActive: false
    },
    {
        name: "South Africa",
        es_name: "Sudáfrica",
        isActive: false
    },
    {
        name: "Spain",
        es_name: "España",
        isActive: false
    },
    {
        name: "Sri Lanka",
        es_name: "Sri Lanka",
        isActive: false
    },
    {
        name: "Sudan",
        es_name: "Sudán",
        isActive: false
    },
    {
        name: "Suriname",
        es_name: "Surinam",
        isActive: false
    },
    {
        name: "Swaziland",
        es_name: "Swazilandia",
        isActive: false
    },
    {
        name: "Sweden",
        es_name: "Suecia",
        isActive: false
    },
    {
        name: "Switzerland",
        es_name: "Suiza",
        isActive: false
    },
    {
        name: "Syrian Arab Republic",
        es_name: "Siria",
        isActive: false
    },
    {
        name: "Taiwan, Province of China",
        es_name: "Taiwán",
        isActive: false
    },
    {
        name: "Tajikistan",
        es_name: "Tadjikistan",
        isActive: false
    },
    {
        name: "Tanzania, United Republic of",
        es_name: "Tanzania",
        isActive: false
    },
    {
        name: "Thailand",
        es_name: "Tailandia",
        isActive: false
    },
    {
        name: "Timor-Leste",
        es_name: "Timor Oriental",
        isActive: false
    },
    {
        name: "Togo",
        es_name: "Togo",
        isActive: false
    },
    {
        name: "Tokelau",
        es_name: "Tokelau",
        isActive: false
    },
    {
        name: "Tonga",
        es_name: "Tonga",
        isActive: false
    },
    {
        name: "Trinidad and Tobago",
        es_name: "Trinidad y Tobago",
        isActive: false
    },
    {
        name: "Tunisia",
        es_name: "Túnez",
        isActive: false
    },
    {
        name: "Turkey",
        es_name: "Turquía",
        isActive: false
    },
    {
        name: "Turkmenistan",
        es_name: "Turkmenistan",
        isActive: false
    },
    {
        name: "Turks and Caicos Islands",
        es_name: "Islas Turcas y Caicos",
        isActive: false
    },
    {
        name: "Tuvalu",
        es_name: "Tuvalu",
        isActive: false
    },
    {
        name: "Uganda",
        es_name: "Uganda",
        isActive: false
    },
    {
        name: "Ukraine",
        es_name: "Ucrania",
        isActive: false
    },
    {
        name: "United Arab Emirates",
        es_name: "Emiratos Árabes Unidos",
        isActive: false
    },
    {
        name: "United Kingdom",
        es_name: "Reino Unido",
        isActive: false
    },
    {
        name: "United States",
        es_name: "Estados Unidos",
        isActive: false
    },
    {
        name: "Uruguay",
        es_name: "Uruguay",
        isActive: false
    },
    {
        name: "Uzbekistan",
        es_name: "Uzbekistán",
        isActive: false
    },
    {
        name: "Vanuatu",
        es_name: "Vanuatu",
        isActive: false
    },
    {
        name: "Venezuela",
        es_name: "Venezuela",
        isActive: false
    },
    {
        name: "Viet Nam",
        es_name: "Vietnam",
        isActive: false
    },
    {
        name: "Virgin Islands, British",
        es_name: "Islas Vírgenes Británicas",
        isActive: false
    },
    {
        name: "Virgin Islands, U.S.",
        es_name: "Islas Vírgenes Americanas",
        isActive: false
    },
    {
        name: "Wallis and Futuna",
        es_name: "Wallis y Futuna",
        isActive: false
    },
    {
        name: "Western Sahara",
        es_name: "Sáhara Occidental",
        isActive: false
    },
    {
        name: "Yemen",
        es_name: "Yemen",
        isActive: false
    },
    {
        name: "Zambia",
        es_name: "Zambia",
        isActive: false
    },
    {
        name: "Zimbabwe",
        es_name: "Zimbabwe",
        isActive: false
    }
];


export async function seedCountries(dataSource: DataSource) {
    const repo = dataSource.getRepository(Country);
    for(const m of listCountries){
        m.name = m.name.toUpperCase();
        const exists = await repo.findOne({ where: { name: m.name } });
        if (!exists) {
            await repo.save(repo.create(m));
            console.log(`[seed] Country ${m.name} creada`);
        }
    }
}