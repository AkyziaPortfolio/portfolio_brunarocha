/* Portfólio de Bruna Borges da Rocha (Analista SIG) - (c) 2026. Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização da autora. Ver LICENSE. ref: bbr-geo-7c41e9d2 */
// Tradução do portfólio: Português (Brasil) ⇄ Inglês (EUA)
//
// Como funciona:
// - O texto em português continua escrito normalmente no HTML de cada página.
// - Cada texto traduzível tem um atributo data-i18n="chave" (conteúdo do elemento)
//   ou data-i18n-attr="atributo:chave" (ex.: aria-label, title, alt, data-title).
// - As traduções em inglês ficam no objeto EN abaixo. Para mudar um texto em inglês,
//   edite aqui; para incluir um texto novo, crie a chave aqui e marque o elemento no HTML.
// - A escolha do visitante fica salva no navegador e vale para todas as páginas.
// - Também dá para abrir direto em inglês com ?lang=en no endereço
//   (ex.: https://seusite/index.html?lang=en), útil para enviar a recrutadores.
(function () {
    var EN = {
        // ---------- Comum a todas as páginas ----------
        "common.role": "GIS Analyst",
        "common.navLabel": "Main menu",
        "nav.home": "Home",
        "nav.solutions": "Geospatial Solutions",
        "nav.webgis": "WebGIS",
        "nav.cartography": "Cartography",
        "nav.reports": "Reports",
        "nav.article": "Scientific Article",
        "nav.contact": "Contact",
        "common.footer": "Portfolio | Bruna Borges da Rocha",
        "common.viewer": "Viewer",
        "common.close": "Close",

        // ---------- Início (index.html) ----------
        "index.title": "Portfolio | Bruna Borges da Rocha",
        "index.desc": "Portfolio of Bruna Borges da Rocha, GIS analyst and geospatial solutions developer.",
        "index.aboutTitle": "About me",
        "index.aboutIntro": "I am a GIS Analyst with a bachelor’s degree in Biology and a postgraduate specialization in Geoprocessing. I am currently pursuing a master’s degree in Computer Science, focusing on deep learning for drone image segmentation.",
        "index.tipGis": "GIS",
        "index.tipRs": "Remote Sensing",
        "index.tipProg": "Programming",
        "index.tipAi": "Machine/Deep Learning",
        "index.tipData": "Data Analysis",
        "index.aboutSmall": "I develop geospatial solutions for environmental and socioeconomic projects, integrating digital image processing, automation, geographic databases, and web applications.",
        "index.cta": "See my work",
        "index.expTitle": "Experience and Skills",
        "index.expIntro": "Below are my main areas of experience and expertise:",
        "index.feat1Title": "WEB MAPPING DEVELOPMENT",
        "index.feat1Text": "Development of interactive maps and applications to deliver geospatial data to clients.",
        "index.feat2Title": "GEOSPATIAL DATA ANALYSIS AND STATISTICS",
        "index.feat2Text": "Processing and analysis of large volumes of data to extract insights and support decision-making.",
        "index.feat3Title": "ROUTE PLANNING",
        "index.feat3Text": "Development of route plans for field mapping, surveys, and more.",
        "index.feat4Title": "GEOPROCESSING/CARTOGRAPHY",
        "index.feat4Text": "Use of specialized software (QGIS and ArcGIS/ArcMap/Pro/ArcGIS Online). Data production and cartography for environmental studies such as DSA/ETSA, EAS, and EIA/RIMA (Brazilian environmental licensing studies), environmental site investigations, and others.",
        "index.feat5Title": "REMOTE SENSING",
        "index.feat5Text": "Geospatial analysis and digital image processing using satellite and drone (UAV) imagery.",
        "index.feat6Title": "TASK AUTOMATION",
        "index.feat6Text": "Automation of tasks to save time on lengthy processes.",
        "index.feat7Title": "AI (MACHINE/DEEP LEARNING)",
        "index.feat7Text": "Building artificial intelligence models with custom datasets or datasets from open sources. Applying pre-trained models, fine-tuning, and selecting suitable architectures.",
        "index.feat8Title": "DASHBOARD DEVELOPMENT",
        "index.feat8Text": "Development of interactive dashboards for visualizing and analyzing geospatial data.",
        "index.contactTitle": "Contact me",
        "index.address": "Address",
        "index.city": "Criciúma,<br>Santa Catarina, Brazil",
        "index.phone": "Phone",
        "index.phoneNumber": "+55&nbsp;(48)&nbsp;99141&#8209;2514",
        "index.mapTitle": "Map of Criciúma, SC, Brazil",

        // ---------- Soluções Geoespaciais (geosolutions.html) ----------
        "sol.title": "Geospatial Solutions | Bruna Borges da Rocha",
        "sol.desc": "Geospatial solution projects by Bruna Borges da Rocha, with demo videos.",
        "sol.h1": "Geospatial solutions",
        "sol.intro": "A selection of projects developed as examples of geospatial solutions. Click a project’s preview to watch the full video demo.",
        "sol.c1Title": "Interactive map for presenting results",
        "sol.c1Watch": "Watch the video: Interactive map for presenting results",
        "sol.c1Text": "In this example, I developed an interactive choropleth map of dengue deaths in Brazil, based on DataSUS data (05/13/2024). In addition to the number of deaths, the map shows each state’s population density (inhabitants/km²), according to the 2022 IBGE Census. It was built with Python, using libraries such as folium, pandas, geopandas, branca, and shapely, along with several plugins and modules.",
        "sol.c2Title": "Land surface temperature analysis",
        "sol.c2Watch": "Watch the video: Land surface temperature analysis",
        "sol.c2Text": "In this example, I developed an application on Google Earth Engine, a cloud-based platform for geospatial analysis and development, using JavaScript. The application shows the areas with the highest land surface temperature (LST) in the municipality of São Ludgero, using the NDVI vegetation index as a parameter. It was built through digital image processing (DIP) of Landsat 8 satellite imagery and also includes a chart comparing LST variation in vegetated versus built-up environments.",
        "sol.c3Title": "Land use and land cover analysis",
        "sol.c3Watch": "Watch the video: Land use and land cover analysis",
        "sol.c3Text": "In this example, I developed an interactive map using JavaScript, HTML, and CSS to visualize geospatial data. It was built with Esri’s ArcGIS Maps SDK for JavaScript, integrating several key modules such as ImageryLayer, Locate, and SceneView, among others. The main goal of this application is to let users explore land use and land cover classes interactively and in 3D, through a dynamic and intuitive interface.",
        "sol.c4Title": "Route planning with an interactive map",
        "sol.c4Watch": "Watch the video: Route planning with an interactive map",
        "sol.c4Text": "This application was built with JavaScript, HTML, and CSS. Its main goal is automatic route planning. It uses the openrouteservice API and the Leaflet library. Users can create the shortest possible route simply by marking the start and end points on the interactive map, making it easy to plan multiple routes.",
        "sol.c5Title": "Climatological analysis with CHIRPS data",
        "sol.c5Watch": "Watch the video: Climatological analysis with CHIRPS data",
        "sol.c5Text": "This example uses CHIRPS precipitation data through the geemap package, which enables interaction with the Google Earth Engine (GEE) platform. It calculates the average daily precipitation (mm/day) from January to July for the state of Paraná (PR), Brazil. The average was obtained by processing the CHIRPS daily image collection and computing the mean precipitation value for each pixel within the period and area of interest.",
        "sol.c6Title": "Digital Elevation Model with Google Earth Engine",
        "sol.c6Watch": "Watch the video: Digital Elevation Model with Google Earth Engine",
        "sol.c6Text": "In this example, I developed an application on Google Earth Engine, a cloud-based platform for geospatial analysis and development. The application displays the Digital Elevation Model (DEM) (SRTM mission) of a watershed and also includes a chart comparing elevation variation through zonal statistics.",
        "sol.c7Title": "Supervised classification with Random Forest in GEE",
        "sol.c7Watch": "Watch the video: Supervised classification with Random Forest in GEE",
        "sol.c7Text": "In this example, a supervised classification was performed with the Random Forest classifier on the Google Earth Engine platform. Landsat 8 imagery was used, and the classes were trained with the European Space Agency (ESA) WorldCover land use and land cover dataset, which provides data at 10 m spatial resolution. The model used 10 “trees” and simple random sampling. The classification was run on imagery from two different years to quantify the agriculture class in each year, also producing a comparative bar chart. Finally, the classification was validated to assess its accuracy and the model’s suitability.",
        "sol.c8Title": "ArcGIS Online project",
        "sol.c8Watch": "Watch the video: ArcGIS Online project",
        "sol.c8Text": "This example presents a project built in ArcGIS Pro and integrated with ArcGIS Online, demonstrating how geospatial data can be published, organized, and visualized in a web environment. It covers the municipality of Balneário Camboriú and includes a NASADEM Digital Elevation Model (DEM) (30 m spatial resolution) with contour lines, MapBiomas land use and land cover classes (Forest Formation and Urban Infrastructure) (Collection 3.0, 10 m, Beta), approximate centroids of existing buildings, and restricted-use areas (slopes between 25° and 45°).",
        "sol.c9Title": "Dashboard with ArcGIS Online",
        "sol.c9Watch": "Watch the video: Dashboard with ArcGIS Online",
        "sol.c9Text": "In this example, an environmental analysis was carried out for a delineated drainage area, using the NASADEM Digital Elevation Model (30 m) and a time series of 108 cloud-masked Landsat 8 images (30 m) covering 08/10/2013 to 08/10/2026. The NDVI (≥ 0.66) and NDWI (≥ 0) indices were generated to estimate, respectively, areas of dense, persistent vegetation and areas with persistent water presence, considering threshold occurrence in at least 80% of valid years. In addition, existing buildings, water resources, and possible spring locations were estimated, supported by topographic features derived from the elevation model. Preprocessing and analyses were performed in Google Earth Engine and ArcGIS Pro; the results were then published to ArcGIS Online, where a Dashboard was developed for viewing and querying the information.",
        "sol.c10Title": "Time-series analysis of MapBiomas urban areas using GEE",
        "sol.c10Watch": "Watch the video: Time-series analysis of MapBiomas urban areas using GEE",
        "sol.c10Text": "In this example, in addition to the interactive split panel, two charts are generated: one shows the annual variation, comparing the change in area relative to the previous year, and the other shows the total area of the selected class for each year.",

        // ---------- WebGIS (webgis.html) ----------
        "web.title": "WebGIS | Bruna Borges da Rocha",
        "web.desc": "Interactive maps (WebGIS) developed by Bruna Borges da Rocha.",
        "web.intro": "Interactive maps published on the web, with attribute queries, filters, measurement tools, and data download. Click a cover to open each WebGIS in a new tab.",
        "web.openMap": "Access ↗",
        "web.open": "Access ↗",
        "web.c1Open": "Open the WebGIS: Environmental aspects of a study area on the Rio dos Porcos (opens in a new tab)",
        "web.c1Title": "Environmental aspects of a study area on the Rio dos Porcos",
        "web.c1Text1": "Interactive map bringing together environmental data for a study area along the Rio dos Porcos (225 ha, plus a 50 m surrounding buffer, totaling about 256 ha). It presents land use and land cover (pasture, dense vegetation, access roads, bare soil, buildings, and water), the Permanent Preservation Area (APP) delineated under Brazilian Federal Law 12,651/2012, hydrography from the SIGSC/ANA database, the main river, and possible spring locations.",
        "web.c1Text2": "In the mapping, pasture covers about 66% of the area and dense vegetation 23%. Users can query attributes with a click, open each layer’s attribute table, filter by attribute, measure distances and areas, switch the basemap, and download the data as Shapefile, GeoJSON, KML, or CSV.",
        "web.c2Open": "Open the WebGIS: PRODES Atlantic Forest with TerraBrasilis (INPE) data (opens in a new tab)",
        "web.c2Eyebrow": "WebGIS",
        "web.c2Title": "PRODES Atlantic Forest with TerraBrasilis (INPE) data",
        "web.c2Text1": "A WebGIS that consumes, in real time, the public map services (WMS and WFS) from the GeoServer of TerraBrasilis, a platform of Brazil’s National Institute for Space Research (INPE). It presents layers from PRODES monitoring of the Atlantic Forest biome: the biome boundary, protected areas, water bodies, and a time-series mosaic of satellite imagery with date selection.",
        "web.c2Text2": "Users can query attributes with a click, open the attribute table, apply filters executed on the server itself, measure distances and areas, and download the data as Shapefile, GeoJSON, KML, or CSV, generated directly by GeoServer.",
        "web.c3Open": "Open the WebGIS: Offline field mapping (opens in a new tab)",
        "web.c3Eyebrow": "WebGIS · Field use (in Portuguese)",
        "web.c3Title": "Field mapping, even without internet",
        "web.c3Text1": "A WebGIS built for field mapping, such as road network classes and hydrography. It runs on mobile phones and can be installed as an app. Users draw points, lines, areas, rectangles, and circles over satellite imagery, add points at their own GPS position, and automatically see length, area, perimeter, and UTM coordinates.",
        "web.c3Text2": "Drawings are saved on the device itself, and the working area can be stored for offline use. Users can import Shapefile, KML, and KMZ in any coordinate system, convert coordinates between lat/long and UTM, and download the data as Shapefile, KML, or CSV (SIRGAS 2000 or WGS 84).",

        // ---------- Cartografia (cartography.html) ----------
        "map.title": "Cartography | Bruna Borges da Rocha",
        "map.desc": "Maps produced in GIS software by Bruna Borges da Rocha.",
        "map.h1": "Cartographic work",
        "map.intro": "A selection of maps produced in GIS software and their practical applications. Click a map to enlarge it; the land use and land cover maps can also be downloaded as PDFs (in Portuguese).",
        "map.enlarge": "Enlarge",
        "map.download": "Download PDF",
        "map.openPdf": "Open PDF",
        "map.c1Full": "Land Use and Land Cover Map – Rio dos Porcos (Içara, SC)",
        "map.c1Enlarge": "Enlarge the map: Land Use and Land Cover Map – Rio dos Porcos (Içara, SC)",
        "map.c1Text1": "Land use and land cover map of a 225.05 ha study area in Içara (SC, Brazil), mapped with a 50 m surrounding buffer (255.81 ha in total). Pasture predominates (66.50%), followed by dense vegetation (23.08%), access roads (5.08%), bare soil (3.03%), buildings (1.77%), and water (0.55%).",
        "map.c1Text2": "The map also shows the Permanent Preservation Areas (APPs), possible springs, the main river, and approximate hydrography. Sources: IBGE (2025), OpenBuildings V3, OpenStreetMap, Google Satellite, and SIGSC/ANA. The same data can be explored in the <a href=\"webgis.html\">WebGIS</a>.",
        "map.c1Title": "Land Use and Land Cover Map",
        "map.c2Full": "Land Use and Land Cover Map – Balneário Arroio do Silva (SC)",
        "map.c2Enlarge": "Enlarge the map: Land Use and Land Cover Map – Balneário Arroio do Silva (SC)",
        "map.c2Text1": "Land use and land cover map of a 225.05 ha study area in Balneário Arroio do Silva (SC, Brazil), on the southern coast of Santa Catarina, covering the urban grid, the beach strip, and the ocean. Pasture (46.39%) and buildings (24.68%) predominate, followed by access roads (12.21%), bare soil/sand (9.17%), and ocean (7.10%), along with small portions of wetland, dense vegetation, and water.",
        "map.c2Text2": "Sources: IBGE (2025), OpenBuildings V3, OpenStreetMap, and Google Satellite.",
        "map.c2Title": "Environmental Aspects Map",
        "map.c3Full": "Elevation Map",
        "map.c3Enlarge": "Enlarge the map: Elevation Map",
        "map.c3Text1": "Map showing a 30 m spatial resolution Digital Elevation Model (DEM) from the SRTM mission. A DEM provides elevation data for the desired area or region and can be used to extract the drainage network, stream order, possible springs, and watersheds, for example. A slope raster can also be derived from the DEM. The map was produced in QGIS 3.28.",
        "map.c4Full": "Slope Map",
        "map.c4Enlarge": "Enlarge the map: Slope Map",
        "map.c4Text1": "This map shows the municipality’s slope (%) using a slope raster derived from the DEM. Here slope is expressed as a percentage, but it can also be expressed in degrees. It is very useful for identifying areas restricted for construction, for example in urban planning. The map was produced in QGIS 3.28.",
        "map.c5Full": "Normalized Difference Vegetation Index (NDVI) Map",
        "map.c5Enlarge": "Enlarge the map: Normalized Difference Vegetation Index (NDVI) Map",
        "map.c5Text1": "The NDVI is commonly used to obtain quantitative vegetation index data, indicating areas with higher or lower vegetation vigor; it ranges from -1 to 1. When vegetation vigor is low or vegetation is absent, values are closer to -1, and they are closer to 1 in the opposite case. In this example, a CBERS-4A satellite image with 8 m spatial resolution was used, and the final product was calculated from bands B4 and B5. The processing was done in QGIS 3.28.",
        "map.c6Full": "Stream Order Map",
        "map.c6Enlarge": "Enlarge the map: Stream Order Map",
        "map.c6Text1": "This map shows the order of streams generated from an SRTM (30 m) Digital Elevation Model (DEM). First, the DEM was preprocessed to remove spurious sinks; then flow direction and flow accumulation were computed, which allowed the streams to be extracted using the raster calculator. From these generated drainage lines, the order of each stream can then be determined. In this example, the Strahler method was applied, in which first-order streams are those connected directly to springs. This map was produced in ArcGIS/ArcMap 10.5.",

        // ---------- Relatórios (reports.html) ----------
        "rep.title": "Reports | Bruna Borges da Rocha",
        "rep.desc": "Simplified reports based on geospatial analyses.",
        "rep.h1": "Simplified reports",
        "rep.intro": "A selection of simplified reports based on geospatial analyses. The reports are written in Portuguese.",
        "rep.c1Title": "Supervised classification report with Random Forest",
        "rep.c1Text": "Example of a simplified report using geospatial data generated on the Google Earth Engine (GEE) platform. The report covers supervised classification with the Random Forest algorithm and the pre-trained European Space Agency (ESA) WorldCover model.",
        "rep.c2Title": "Report on planted forest (silviculture) areas and the Normalized Difference Vegetation Index (NDVI)",
        "rep.c2Text": "Example of a report analyzing land use and land cover classes based on MapBiomas Collection 9 data. The report covers the variation in mean NDVI in planted forest areas in the municipality of Joinville, SC.",
        "rep.openPdf": "Open PDF",
        "rep.download": "Download",

        // ---------- Artigo Científico (articles.html) ----------
        "art.title": "Scientific Article | Bruna Borges da Rocha",
        "art.desc": "Scientific article by Bruna Borges da Rocha published in a Qualis A1 journal.",
        "art.h1": "Scientific article published in the journal Ra’e Ga: o Espaço Geográfico em Análise",
        "art.intro": "Want to read my first scientific article? You can access it below, in English or Portuguese. :)",
        "art.c1Title": "Article (Portuguese version): “Análise de parâmetros biofísicos (vegetação e temperatura de superfície terrestre) com imagens de satélite utilizando a plataforma Google Earth Engine”",
        "art.c2Title": "Article (English version): “Analysis of biophysical parameters (vegetation and land surface temperature) with satellite images using the Google Earth Engine platform”",
        "art.read": "Read the article",
        "art.download": "Download",
    };

    var STORAGE_KEY = 'portfolio-lang';
    var root = document.documentElement;

    function savedLang() {
        try {
            var url = new URLSearchParams(location.search).get('lang');
            if (url === 'en' || url === 'pt') { localStorage.setItem(STORAGE_KEY, url); return url; }
            return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';
        } catch (e) { return 'pt'; }
    }

    var lang = savedLang();
    root.lang = lang === 'en' ? 'en-US' : 'pt-BR';
    // evita mostrar o português por um instante antes de trocar para o inglês
    if (lang === 'en') {
        root.classList.add('i18n-carregando');
        setTimeout(function () { root.classList.remove('i18n-carregando'); }, 1500);
    }

    function aplicar(novo) {
        lang = novo;
        var en = lang === 'en';
        root.lang = en ? 'en-US' : 'pt-BR';

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var chave = el.getAttribute('data-i18n');
            if (el.__pt === undefined) el.__pt = el.innerHTML;
            var novoHtml = en && EN[chave] != null ? EN[chave] : el.__pt;
            if (el.innerHTML !== novoHtml) el.innerHTML = novoHtml;
        });

        document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            if (!el.__ptAttr) el.__ptAttr = {};
            el.getAttribute('data-i18n-attr').split(';').forEach(function (par) {
                var i = par.indexOf(':');
                var nome = par.slice(0, i).trim(), chave = par.slice(i + 1).trim();
                if (!(nome in el.__ptAttr)) el.__ptAttr[nome] = el.getAttribute(nome);
                var valor = en && EN[chave] != null ? EN[chave] : el.__ptAttr[nome];
                if (valor != null) el.setAttribute(nome, valor);
            });
        });

        document.querySelectorAll('.lang-switch button').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
        });

        root.classList.remove('i18n-carregando');
        document.dispatchEvent(new CustomEvent('idioma', { detail: { lang: lang } }));
    }

    function criarBotoes() {
        var header = document.querySelector('.site-header');
        if (!header || header.querySelector('.lang-switch')) return;
        var grupo = document.createElement('div');
        grupo.className = 'lang-switch';
        grupo.setAttribute('role', 'group');
        grupo.setAttribute('aria-label', 'Idioma / Language');
        grupo.innerHTML =
            '<button type="button" data-lang="pt" lang="pt-BR" title="Ver em português">PT</button>' +
            '<button type="button" data-lang="en" lang="en-US" title="View in English">EN</button>';
        grupo.addEventListener('click', function (e) {
            var b = e.target.closest('button[data-lang]');
            if (!b) return;
            var novo = b.getAttribute('data-lang');
            try { localStorage.setItem(STORAGE_KEY, novo); } catch (err) {}
            // tira o ?lang= do endereço para a escolha do botão valer ao recarregar
            if (location.search.indexOf('lang=') !== -1 && window.history && history.replaceState) {
                var url = new URL(location.href);
                url.searchParams.delete('lang');
                history.replaceState(null, '', url.pathname + url.search + url.hash);
            }
            aplicar(novo);
        });
        header.appendChild(grupo);
    }

    window.I18N = {
        get lang() { return lang; },
        t: function (pt, en) { return lang === 'en' ? en : pt; }
    };

    function iniciar() { criarBotoes(); aplicar(lang); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();
