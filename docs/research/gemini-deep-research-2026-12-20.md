# Shopping malls digital experience: Central Asia, CIS, Europe, Asia

Source chat: https://gemini.google.com/app/8d19b7d090e0e302

## Plan

How do shopping malls serve visitors, tenants and management digitally? Compare named malls in Central Asia (Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan), Russia, Turkey, Europe (Westfield/URW, Klépierre, Ingka Centres), the Middle East and Asia (including WeChat mini-programs). For each region cover: websites (store directory, interactive floor maps, offers, parking, loyalty, languages, tech stack and map vendors), Telegram/WhatsApp bots and mobile apps, how tenants update content, analytics/KPIs, and mall marketplace or click-and-collect experiments (what worked, what failed). Include tables with URLs and source dates, best practices, anti-patterns and 2024–2026 trends. Answer in English with citations.

## Report

Digital Service Models in Shopping Malls: Global Comparison Across Visitors, Tenants, and Management (2024–2026)

Modern shopping malls serve three distinct constituencies through converging digital layers: visitors (discovery, indoor wayfinding, parking and EV charging, loyalty, promotions, and click-and-collect), tenants (sales reporting, maintenance ticketing, offer uploads, and customer insights), and management (footfall and spatial analytics, automated turnover tracking, retail media monetization, and leasing optimization)
. Across the six regions analyzed below, digital maturity splits sharply along two axes: ecosystem architecture (super-app and mini-program ecosystems in China and Singapore, Telegram- and super-app-led loyalty in Russia and Kazakhstan, and integrated B2B IWMS plus retail media stacks in Europe) and data availability (publicly documented KPIs and enterprise software platforms in Europe and select Kazakh malls versus social-media-centric or opaque stacks in parts of Central Asia, Russia, and Turkey)
.   

Two structural caveats apply to the underlying evidence base. First, several named markets and properties—specifically Tajikistan (Dushanbe Mall), Ashgabat Mall (Turkmenistan), Klépierre's proprietary app stack, Ingka Centres' app and map vendors, Doha Festival City, Riyadh Park, ICONSIAM's LINE Official Account, Lotte World Mall, and Harbour City—lack primary technical disclosures in the available public records and are flagged explicitly as evidence gaps rather than extrapolated. Second, performance figures such as loyalty growth rates, annual operational savings, and consumer AI openness frequently originate from vendor marketing materials or trade publications rather than independent audits and are attributed accordingly
.   

1. Regional Comparison of Mall Digital Ecosystems

The table below synthesizes the core digital capabilities, platforms, and primary evidence gaps across the six target regions.

Region	Key Named Malls	Visitor Channels (Web / App / Bot)	Loyalty & Parking Integration	Tenant & Management Stack	Marketplace / Click-and-Collect Status
Central Asia	Tashkent City Mall, Samarqand Darvoza, Compass, Riviera (UZ); Dostyk Plaza, Shymkent Plaza, Esentai Mall (KZ); Asia Mall, Bishkek Park, Dordoi Plaza (KG); Berkarar (TM)	

Websites in RU/EN/UZ/KG; Telegram channels (UZ); Smart Plaza & Esentai apps (KZ); Asia Mall app (KG); social-only listings (TM)

	

Smart Plaza (bonuses pay parking); Asia Mall (MBank QR + receipt scan for free parking); TokBor EV app (UZ)

	

AUSS (Watcom) automated tenant sales & VCS (Watcom) footfall counting at Dostyk Plaza
; no public tenant-portal data elsewhere

	

No mall-owned marketplace documented; third-party taxi/cinema booking links


Russia	MEGA, Afimall City, Aviapark	

RU websites, native mobile apps, Telegram bots (@mega_rus_bot, Hello Park tenant bot), MAX chatbot

	

MEGA Friends (app/web/TG bot + receipt scan); AFI CLUB (QR receipts pay up to 100% parking)

	No public disclosures on indoor map vendors or tenant IWMS portals	No mall-owned marketplace experiments documented
Turkey	Zorlu Center, İstinyePark, Akasya, Akbatı, Emaar Square Mall	

TR/EN websites; Zorlu World, İstinyePark, Akasya, Emaar Square mobile apps; KVKK cookie/privacy controls

	

Zorlu World: Bluetooth live nav, Find My Car, LPR contactless parking, valet call & pay

	

Zorlu Group ISO 50001 & integrated Car Park Management System
; tenant portals not publicly detailed

	No public click-and-collect or marketplace experiments documented
Europe	Westfield / URW centers, Klépierre, Ingka Centres (Livat)	

Multi-country localized web; Westfield App; Visioglobe 3D maps (Westfield URW client)

	

Westfield Club (parking perks, babysitting, personal shopper); coalition loyalty via Placewise / Coniq

	

Kinexio (ex-Mallcomm), Chainels, Properlex; Westfield Rise AI retail media + Azerion audio

	

OneMarket excluded from URW synergies (2019), entity ended Feb 2021; physical pickup hubs & Library of Things active


Middle East	The Dubai Mall, Mall of the Emirates, City Centre Deira/Mirdif, Yas Mall	

EN/AR (plus tourist city app languages); dedicated mall apps; WhatsApp used for raffles & sharing

	

SHARE app (OCR receipt scanning across MAF malls); Emirates Skywards Everyday at Dubai Mall

	No public disclosures on indoor map vendors or tenant content portals	No public mall-owned marketplace experiments documented
Asia	K11, Wanda Plaza, Joy City, Taikoo Li, SKP (CN); Jewel Changi (SG); ICONSIAM (TH)	

WeChat Mini-Programs & Official Accounts (CN); Changi App + Telegram & WhatsApp (SG, EN/ZH)

	

WeChat Wallet membership + points-for-parking (Joy City, Wanda); Changi Rewards linked to CapitaStar (SG)

	

Azoya SaaS social commerce suite (K11 Go HK)
; Xiaohongshu/Douyin traffic funnel

	

O2O mini-program commerce baseline in China; iShopChangi integrated online retail (SG)

  
2. Central Asia: Uneven Maturity Across Five Markets

Central Asia exhibits the widest internal maturity gap of any region studied, ranging from data-driven ecosystem platforms in Kazakhstan to social-channel and directory-led operations in Uzbekistan, Kyrgyzstan, and Turkmenistan.

Websites, Directories, Maps, Parking, and Languages

In Uzbekistan, Tashkent City Mall (tcmall.uz) operates a bilingual Russian/English site organized by Shopping, Food & Beverages, Entertainment & Leisure, Services, and Attendance, featuring store listings with floor references (for example, "2-nd floor" with "View On Map" links) and news/event updates through late 2025
. Rather than a mall-owned super-app for parking, its utility layer incorporates third-party services—notably TokBor EV charging stations, whose companion mobile app allows drivers to locate chargers, plan routes, and pay for charging
. Visitor reviews praise its modern architecture while occasionally flagging that parking can be tricky
. Compass Mall (compassmall.uz) provides a bilingual RU/EN site covering its 40,000 m² complex (with 1,800 m² of glass roofing) and cinema schedule, though footer copyright notices remain dated 2022
. Riviera Mall (riviera-mall.uz/kinoteatr) and Samarqand Darvoza (sdmall.uz) rely heavily on local aggregators (goto.uz for movie schedules, 2gis.uz for routing and taxi ordering) rather than deeply interactive indoor floor maps
.   

In Kazakhstan, Dostyk Plaza (dostykplaza.kz/en/indicators/) and Shymkent Plaza (shymkentplaza.kz/en/indicators/) lead the region in structured English/Russian web disclosures aimed at both shoppers and leasing stakeholders, publishing floor heights, entrance traffic shares, and parking capacities
. Dostyk Plaza lists 1,300 parking spaces on its official indicators page, whereas a third-party retail intelligence aggregator (getoccupi.com) reports 2,000 spaces and 8,000,000 annual visitors—a discrepancy illustrating the importance of verifying aggregator metrics against official landlord disclosures
.   

In Kyrgyzstan, Asia Mall (asiamall.kg/en) presents a clean English/Russian/Kyrgyz web presence detailing its 55,000 m², 4 shopping floors, 100+ boutiques, 2 underground parking levels (1,000 spaces), and live cinema schedules
. Its parking workflow is among the most concretely documented in Central Asia: visitors can scan QR codes at entrances/exits inside the MBank app to enter their license plate and pay (with a 15-minute exit grace period before an additional 50 KGS applies), or scan shopping receipts inside the Asia Mall app to earn free parking coupons on spends exceeding 400 KGS (standard tariff: first 15 minutes free; first 2 hours 50 soms; beyond 2 hours 10 soms/hour; overnight cutoff 03:00 AM with a 1,000 som fine)
. Bishkek Park (bishkekpark.kg, 110 stores plus FunCity kids zone) and Dordoi Plaza (dordoiplaza.kg/en/shops, 90+ brands) offer straightforward store and event directories and typically provide 1–3 free parking hours
.   

In Turkmenistan, Berkarar Shopping and Entertainment Center (Ashgabat) appears primarily on local third-party directory Takmyn (takmyn.com.tm, supporting Turkmen, Russian, and English) with transit bus routes and proximate tenant listings, while Ashgabat Mall lacks official public digital-stack documentation
. For Tajikistan (Dushanbe Mall), no official website, mobile app, bot, tenant portal, or analytics disclosures were available in public English/Russian records. No indoor mapping vendor (such as Mappedin, Visioglobe, or Pointr) is publicly confirmed for any mall across the five Central Asian countries.   

Telegram Bots and Mobile Apps

In Uzbekistan, Telegram functions as the de facto broadcast layer ahead of native apps: Samarqand Darvoza runs @Samarqanddarvoza (publishing hours, videos, and cross-links to Instagram), while major tenants inside Tashkent malls—such as LC Waikiki (@lcwaikiki_uzbekistan), Korzinka, Apex Pizza, and Chopar Pizza—operate their own Telegram channels and ordering bots
. In Kazakhstan, Smart Plaza (kz.smartplaza, updated March 28, 2024 on Google Play) unifies Dostyk Plaza and Shymkent Plaza with store promotions, Cinemax Dolby Atmos 3D ticketing, and bonus-based parking payments
. Esentai Mall runs a separate loyalty app (kz.striks.esentai) that automatically enrolls users upon download
. However, Google Play reviews from November 2021 for Smart Plaza highlight two classic app friction points: mandatory collection of extensive personal data (city, date of birth, gender, surname, email, and phone number) and terminal QR-scan crashes when paying for parking
. In Kyrgyzstan, the Asia Mall app (developed by MDigitals; Android updated October 8, 2026; iOS actively updated through 2025–2026) adds Kyrgyz Latin-alphabet support for registration and data entry alongside giveaways, promotions, and receipt-scanning parking coupons
. In Turkmenistan, Berkarar promotes Instagram and TikTok (@berkarar.official) rather than a native app or messenger bot
.   

Tenant Updates, Analytics/KPIs, and Marketplace Experiments

Dostyk Plaza stands out across Central Asia for disclosing its automated landlord-tenant analytics stack on its official indicators page: AUSS (Watcom) collects, uploads, and processes each tenant's sales data automatically (eliminating manual input), while VCS (Watcom) handles internal visitor counting
. Reported official benchmarks include 20,000–25,000 weekday visitors, 4,500–5,000 weekday / 5,000–8,000 weekend cars per day, 63% buyer conversion (based on 2022 figures), $271 million turnover, 99% occupancy, $656 average weighted rate, and entrance-level footfall splits (Main 27.92%, Galmart 26.63%, South 14.49%, Plaza 8.49%, Minutka 6.76%, Sulpak 6.00%, Galmart lobby 5.39%, Sulpak lobby 4.32%)
. Separately, a 2026 marketing award case study (taf26.marketing.uz) documents how Smart Plaza reactivated visitors inactive for more than six months by integrating paid media, CRM, email, push notifications, the super-app, and offline activations—tracking the full-funnel KPI chain: Ad → Install → Registration → Physical Visit → Purchase → Repeat Visit
. No evidence was found of mall-operated online marketplaces or centralized click-and-collect hubs in Central Asia.   

Mall / Platform (Central Asia)	Source Type	URL	Source Date
Tashkent City Mall (EN site)	Official mall website	https://tcmall.uz/en	Sep–Dec 2025 news; 2026 footer
Tashkent City Mall — TokBor EV	Official mall website	https://tcmall.uz/en/services/tokbor-zaryadnye-stanczii-dlya-elektromobilej	2026
Samarqand Darvoza Telegram	Official Telegram channel	https://t.me/s/Samarqanddarvoza?before=2	Not specified
Compass Mall	Official mall website	https://compassmall.uz/	©2022 footer
Dostyk Plaza Indicators	Official mall website	https://dostykplaza.kz/en/indicators/	2022 figures (updated page)
Smart Plaza App	Google Play listing	https://play.google.com/store/apps/details?id=kz.smartplaza&hl=en	Mar 28, 2024 (reviews Nov 2021)
Smart Plaza Reactivation Case	Marketing award case	https://taf26.marketing.uz/en/case/95.htm	2026
Esentai Mall App	Google Play listing	https://play.google.com/store/apps/details?id=kz.striks.esentai	Not specified
Asia Mall App (iOS)	Apple App Store	https://apps.apple.com/kg/app/asia-mall/id1525094822	Feb–Aug 2025; Apr 2026 (v1.6.9)
Asia Mall App (Android)	Google Play listing	https://play.google.com/store/apps/details?id=kg.mdigital.asiamallretail.app	Oct 8, 2026
Asia Mall Parking Guide	Official mall website	https://www.asiamall.kg/en/parking-space	Not specified
Bishkek Park	Official mall website	https://www.bishkekpark.kg/	Not specified
Dordoi Plaza Shops	Official mall website	https://dordoiplaza.kg/en/shops	Not specified
Berkarar (Takmyn listing)	Local directory aggregator	https://takmyn.com.tm/org/5452?lang=en	Not specified
3. Russia: Telegram-Bot Loyalty Replacing Plastic Cards

Russia's leading shopping center operators treat Telegram chatbots as a primary, low-friction loyalty channel operating alongside native mobile apps and websites, eliminating plastic cards in favor of per-shopper QR codes
.   

MEGA operates its MEGA Friends loyalty program across three synchronized front ends: the website (mega.ru), the mobile app, and the @mega_rus_bot Telegram bot
. Working with creative studio SMIT, MEGA uses the Telegram bot for receipt scanning, interactive gamification (such as "Wheel of Fortune" giveaways), and loyalty registration
. Russian retail trade media (adpass.ru, new-retail.ru) report that adding the Telegram bot expanded the MEGA Friends member base, accelerated registration, and enabled MEGA to populate richer customer profiles for the first time—though no audited conversion percentages are disclosed publicly
.   

Afimall City (afimall.ru/mobile/, Telegram channel t.me/s/afimall_trc) pairs its native mobile app with the AFI CLUB loyalty program, letting visitors scan QR codes on paper receipts to accumulate points redeemable for up to 100% free parking, store discounts, gifts, event tickets, and prize draws
. Aviapark publishes formal bonus-program governance terms online (aviapark.com/terms/pravila-bonusnoi-programmy-ao-tvk-aviapark)
. At the tenant level inside Aviapark, entertainment anchor Hello Park Aviapark (hellopark-avk.ru/loyalty) illustrates Russia's multi-bot standard: shoppers choose between a Telegram bot, a MAX chatbot, or an electronic wallet card to earn tiered cashback (5% to 15%, where 1 point = 1 RUB, redeemable offline only up to 30% of checks ≥100 RUB), requiring a dynamic QR code or electronic card rather than a phone number alone for security at redemption
.   

Public documentation retrieved for this review does not identify Russian malls' indoor mapping vendors, B2B tenant content-update portals, automated footfall/sales analytics KPIs, or outcomes of mall-operated marketplace or click-and-collect experiments.

Mall / Platform (Russia)	Source Type	URL	Source Date
MEGA Friends Novosibirsk	Official mall website	https://mega.ru/megafriends/novosibirsk/	Not specified
MEGA TG Bot Gamification	Trade media (sostav.ru)	https://www.sostav.ru/publication/koleso-fortuny-73101.html	Not specified
MEGA Friends Case	Trade media (adpass.ru)	https://adpass.ru/kampaniya-millionnyj-uchastnik-mega-friends-otkrytie-novogo-marketingovogo-kanala/	Not specified
Afimall Mobile App / AFI CLUB	Official mall website	https://afimall.ru/mobile/	Not specified
Afimall Telegram Channel	Official Telegram channel	https://t.me/s/afimall_trc/7924	Not specified
Hello Park Aviapark Loyalty	Tenant website	https://hellopark-avk.ru/loyalty	Not specified
Telegram Loyalty Architecture	Vendor blog (townsend.ru)	https://townsend.ru/kak-zapustit-umnuyu-programmu-loyalnosti-v-telegram-bote	Not specified
4. Turkey: Mixed-Use Apps, Bluetooth Wayfinding, and Contactless Parking

Leading Turkish malls—particularly Istanbul's flagship mixed-use complexes—focus digital investment on native mobile apps integrating indoor navigation, parking/valet payments, and cross-property lifestyle perks, backed by explicit personal data protection and cross-border cookie disclosures
.   

Zorlu Center (zorlucenter.com.tr) sets the Turkish benchmark with Zorlu World (winner of four Stevie Awards in 2016)
. Unlike retail-only apps, Zorlu World unifies all components of the mixed-use campus: shopping mall, Zorlu PSM performing arts center, Raffles Istanbul hotel, residences, and offices
. Its feature set directly targets high-friction luxury visits: member-only brand campaigns redeemed via in-store checkout QR scans or promo codes, Bluetooth-based live indoor navigation ("Mağazalara Ulaşım"), Find My Car ("Aracımı Bul") saved-location routing, mobile parking payment by license plate, and valet call & discounted mobile payment
. According to the Zorlu Holding Annual Report 2025, the complex also operates an integrated Car Park Management System equipped with license plate recognition (LPR) for contactless entry and exit alongside UCV technology, while the parent group's energy arm operates the ZES EV charging network across Turkey (185 stations across 81 provinces noted in the group report)
. Zorlu Center also holds ISO 50001 Energy Management System certification (2020)
.   

İstinyePark (istinyepark.com.tr, EN/TR directory) consolidates exclusive brand privileges, event tracking, and parking payments into its mobile app
. Akiş GYO (whose malls Akasya and Akbatı are managed by Akyaşam Yönetim Hizmetleri A.Ş.) launched the Akasya mobile application in 2019 to support customer satisfaction and loyalty, and runs app-exclusive tenant discounts (e.g., Gap campaigns at Akbatı)
. Emaar Square Mall offers a dedicated iOS app (id1241865120) positioned alongside the regional U By Emaar loyalty ecosystem
.   

Public documentation retrieved does not specify third-party indoor mapping vendors (beyond Zorlu World's Bluetooth requirement), Telegram/WhatsApp bots, tenant content-update portals, mall-level conversion/footfall KPIs, or marketplace/click-and-collect experiments for Turkish malls.

Mall / Platform (Turkey)	Source Type	URL	Source Date
Zorlu World Loyalty & Nav	Official mall website	https://www.zorlucenter.com.tr/zorlu-world/	Not specified
Zorlu Center Awards	Official mall website	https://www.zorlucenter.com.tr/en/zorlu-center-awards/	2011–2022 awards
Zorlu Holding Annual Report	Corporate annual report	https://www.zorlu.com.tr/media/pu5fanas/zorlu-holding-annual-report-2025.pdf	2025
Zorlu Privacy Policy	Official legal notice	https://www.zorlucenter.com.tr/en/information/zorlu-yapi-yatirim-a-s/personal-data-protection-and-processing-policy/	Not specified
İstinyePark Directory/App	Official mall website	https://istinyepark.com.tr/en/stores/duka-altin	Not specified
Akasya Project Overview	Corporate REIT website	https://www.akisgyo.com/en/project/akasya/	2019 app launch
Akbatı App Campaign	Official mall website	https://akbati.com/en/campaigns/akbati-mobile-app-users-get-a-special-gap-discount/	Not specified
Emaar Square Mall App	Apple App Store	https://apps.apple.com/cy/app/emaar-square-mall/id1241865120?l=tr	Not specified
5. Europe: Enterprise IWMS Portals, Spatial Vendors, and AI Retail Media

Europe operates the most modular B2B mall tech stack documented in public records, separating consumer-facing experience layers (Westfield Club, interactive maps, pickup hubs) from specialized SaaS vendors handling indoor mapping, tenant portals/IWMS, coalition loyalty, and AI-targeted retail media
.   

Websites, Map Vendors, and Consumer Services

Unibail-Rodamco-Westfield (URW) runs localized multi-country web portals (e.g., westfield.com/en/united-kingdom/london/maps, /en/sweden/tabycentrum/services, /de/germany/hamburg) paired with the Westfield mobile app and Westfield Club loyalty account
. Westfield Club ties digital membership to tangible on-site friction reducers: free babysitting, personal shopper discounts, member parking perks (Hamburg), and Pick up & Service hubs with dedicated fitting rooms (Täby Centrum)
. On the mapping layer, Visioglobe publicly lists Westfield / Unibail-Rodamco among its clients for 2D/3D turn-by-turn indoor mapping
.   

Ingka Centres operates Livat community meeting places across Europe and China (Livat Hammersmith in London; Livat Wuxi, Beijing, Wuhan, and Fuzhou), positioning them around circularity and community services such as the Library of Things rental platform at Livat Hammersmith
. Klépierre is consistently cited alongside URW and Ingka Centres as a major European retail property player, though specific proprietary app and map-vendor disclosures for Klépierre and Ingka Centres were not present in the retrieved public sources
.   

Across the broader European mall vendor landscape, seven specialized platforms define the indoor-mapping and loyalty stack:

Vendor	Category	Key Capabilities & Reported Evidence
Visioglobe	Indoor mapping	

2D/3D turn-by-turn navigation; lists Westfield / Unibail-Rodamco among clients


Pointr	Indoor mapping (AI)	

AI MapScale® 2D/3D mapping; deployed across 2,000 retail stores / 280M sq ft (vendor blog, Oct 2022)


MapsIndoors (MapsPeople)	Indoor mapping + CMS	

AI automated floor-plan updates, DWG/CMS/API, multi-stop routes, accessible routing, heatmaps, QR/kiosk/web/mobile


Mapwise	Zero-app wayfinding	

Kiosk-to-phone QR browser map (no app download); .dwg/.pdf/GeoJSON import; one CMS edit updates kiosk, web & app


Mapxus	Spatial intelligence	

Web-based Mapxus Anywhere + UI SDK; outdoor transit-to-indoor routing; stamp rallies/LBS ads; anonymous spatial analytics


Placewise	Web, CRM & loyalty	

Mall websites + GDPR-ready CRM/loyalty; vendor case claims Waasland (140 shops) grew loyalty base 42% in <60 days


Coniq	Coalition loyalty	

Coniq IQ platform powering over $1.2B annual sales (across-magazine.com, Nov 2024); supports turnover-rent alignment

  
Tenant Content Updates, Management Analytics, and Retail Media

European malls replace ad-hoc emails and spreadsheets with dedicated tenant experience / IWMS portals—most notably Kinexio (formerly Mallcomm), Chainels, and Properlex
. Mallcomm rebranded to Kinexio on February 20, 2025, following its acquisition of security and compliance firm MyTAG
. Designed for schemes with 5 to 500 retailers, it lets tenants submit daily/weekly/monthly sales (via mobile or head-office web dashboard, with optional dashboard "locking" until sales forms are viewed), log maintenance and cleaning tickets, post staff offers/discounts, publish job vacancies, complete paperless H&S/fire audits, and receive emergency panic alerts
. Its vendor datasheet claims clients shifted from monthly sales collection across 900+ tenants to daily sales collection at a 98% success rate
. On December 4, 2024, the platform launched AI-powered sales insights to help facility and asset managers optimize retail mix
.   

Chainels (Android tenant app updated December 2, 2026) provides a branded single-app tenant OS combining turnover reporting (with live deadline countdowns), maintenance ticketing, amenity bookings, surveys, and ERP integrations
. Vendor-published testimonials cite NEPI Rockcastle saving €251,000 per shopping centre per year and SCC saving 2,400 hours on onboarding
. Properlex similarly centralizes invoices, payments, work requests, and sales submissions with Yardi integration
. On the demand-analytics side, wayfinding vendor Ariadne observes that unmatched navigation search queries act as direct leasing signals by revealing categories shoppers seek that lack a tenant
.   

On the retail media side, Westfield Rise (URW's in-house agency spanning 78 URW shopping centers) shifted from selling screen locations statically to using data and AI to target shoppers near the point of purchase
. On June 25, 2026, Westfield Rise entered an exclusive partnership with Azerion to launch an in-mall digital audio advertising offering across URW centers
.   

Marketplace and Click-and-Collect Experiments

Westfield's OneMarket initiative piloted a shared consumer engagement program ("Hadley") and onboarded 150 retail and business partners for a centralized click-and-collect service
. However, URW's March 2019 AMF regulatory filing explicitly excluded OneMarket when citing phased-in cost synergies, and a 2021 ASX annual financial report lists OneMarket Limited with a period ending February 19, 2021—indicating the standalone marketplace/tech vehicle did not remain part of the core operating portfolio
.   

By contrast, carrier-agnostic physical pickup hubs proved durable at the centre level. Westfield Täby Centrum operates a dedicated Pick up & Service point consolidating Postnord, Budbee, Instabox, and DHL parcels with adjacent try-on fitting rooms, turning online fulfillment into physical footfall without forcing landlords to build e-commerce software
. URW annual reports likewise note that centre-level click-and-collect operations helped tenants continue trading during lockdown restrictions
.   

Entity / Platform (Europe)	Source Type	URL	Source Date
Westfield Täby Centrum Services	Official mall website	https://www.westfield.com/en/sweden/tabycentrum/services	Not specified
Westfield Rise + Azerion Audio	Corporate press release	https://www.azerion.com/westfield-rise-and-azerion-enter-into-an-exclusive-partnership-to-launch-the-most-powerful-in-mall-audio-offering-on-the-market-across-the-shopping-centers-of-the-unibail-rodamco-westfield-group/	June 25, 2026
Westfield Rise AI & Data	Corporate news	https://www.westfieldgroup.com/news/allnews/how-westfield-is-putting-data-and-ai-to-work-for-its-retail-partners	Not specified
OneMarket Entity Filing	ASX / Annual Financial Report	https://assets.ctfassets.net/0vreywxqlgab/5ooaTFjh4rgc2M5l7CnQiW/93c8edb98eaaa619af7c3c81277d27cc/2021-Appendix-4E-and-Annual-Financial-Report.pdf	2021 (entity ended Feb 19, 2021)
URW AMF Merger Filing	Regulatory filing (AMF France)	https://echanges.dila.gouv.fr/OPENDATA/AMF/277/2019/03/FC277273491_20190329.pdf	Mar 29, 2019
Mallcomm → Kinexio Rebrand	Vendor press release	https://kinexio.io/resource/mallcomm-becomes-kinexio/	Feb 20, 2025
Mallcomm AI Sales Insights	Trade news (facilitiesdive.com)	https://www.facilitiesdive.com/news/Mallcomm-AI-powered-sales-insights-retail-commercial-property-management/734583/	Dec 4, 2024
Chainels Tenant App	Google Play listing	https://play.google.com/store/apps/details?id=com.chainelsbv.chainels.epp	Dec 2, 2026
Coniq / Placewise Coverage	Trade magazine (across-magazine.com)	https://www.across-magazine.com/wp-content/uploads/2024/11/Across_4_24_ENDVERSION_2_s.pdf	Nov 2024
Visioglobe Client Roster	Vendor website	https://visioglobe.com/	Not specified
Pointr AI MapScale®	Vendor blog	https://www.pointr.tech/blog/worlds-largest-mapping-deployment-home-improvement-store-chain	Oct 23, 2022
6. Middle East: Mega-Mall Navigation and Group-Wide Coalition Loyalty

Gulf mega-malls—led by Dubai's Emaar and Majid Al Futtaim portfolios—prioritize step-by-step navigation inside massive complexes, coalition loyalty with OCR receipt scanning, and festival-driven promotional integration (especially during Dubai Shopping Festival)
.   

The Dubai Mall (Emaar) provides a dedicated mobile app offering step-by-step indoor navigation across its 1,200 stores and over 200 restaurants, alongside push notifications for promotions and offers
. On-site signage operates in multiple languages, while the official city ecosystem (Visit Dubai app, available in English, Arabic, Mandarin, German, French, and Russian) complements mall apps with offline maps and transit integration (RTA Dubai, S'hail, Careem)
. During Dubai Shopping Festival (DSF), The Dubai Mall ties transactions directly to Emirates Skywards Everyday loyalty draws (such as double raffle entries on partner spends)
.   

Majid Al Futtaim pairs individual destination apps (such as the Mall of the Emirates app covering events, offers, guest services, and shop details) with its cross-portfolio SHARE loyalty app spanning Mall of the Emirates, City Centre Mirdif, and City Centre Deira
. UX research highlights OCR receipt scanning inside SHARE as a notable usability advantage that eliminates manual data entry for shoppers
. Yas Mall (Abu Dhabi) integrates into the unified Aldar iOS/Android app suite
. WhatsApp serves both informal group coordination inside large complexes and formal campaign intake—for instance, Dubai Duty Free DSF raffle registration via WhatsApp
.   

Retrieved public records do not identify the specific indoor mapping SDK vendors behind Dubai Mall or Mall of the Emirates apps, B2B tenant content-update portals, mall-level analytics/KPI disclosures, or marketplace/click-and-collect benchmarks. Specific platform details for Doha Festival City and Riyadh Park were also unavailable.

Mall / Platform (Middle East)	Source Type	URL	Source Date
Dubai Mall & MOE App Guide	Official tourism portal (visitdubai.com)	https://www.visitdubai.com/en/articles/useful-apps-for-your-dubai-trip	Not specified
Dubai Shopping Festival Apps	Travel/data blog (tukango.com)	https://tukango.com/blog/dubai-shopping-festival-mobile-data-app-guide	Jan 2026 season (ref.)
DSF SHARE / Skywards / WhatsApp	Local media (timeoutdubai.com)	https://www.timeoutdubai.com/shopping/start-2022-in-style-at-the-dubai-shopping-festival	Dec 2021–Jan 2022
SHARE OCR UX Finding	UX research PDF	https://muhammadusman.com/UX-Research.pdf	Not specified
Yas Mall / Aldar App	Official REIT website	https://www.aldar.com/en/explore-aldar/businesses/investment/retail/malls/yas-mall	Not specified
7. Asia: WeChat Mini-Programs and Interoperable Super-Apps

Asia—led by Mainland China and Singapore—has moved furthest beyond standalone mall websites by embedding retail inside ubiquitous messaging and payment ecosystems where online-to-offline (O2O) functionality is a baseline expectation rather than an innovation
.   

Mainland China: WeChat Mini-Program Ecosystems

By 2026, agency analysis (fashionchinaagency.com) describes luxury and lifestyle malls such as K11, Taikoo Li, and SKP as operating physical retail and digital CRM as one unified system
. Xiaohongshu and Douyin serve as upstream content discovery engines driving footfall into physical spaces, while WeChat Official Accounts (OA) and WeChat Mini-Programs (MP) convert visitors into CRM members without requiring an app-store download
. Within WeChat, malls deploy WeChat Wallet membership cards paired with offline QR-code onboarding, tiered benefits, and automated subscription or template push notifications
. Utility O2O anchors repeat use: Wanda Plaza advertises WeChat mini-programs specifically to prepay parking fees, while Joy City lets members earn cross-brand points redeemable for parking or free gifts
. On the commerce side, K11 Go HK launched using Azoya SaaS to deliver turnkey cross-border social commerce inside WeChat, while viral Member-Get-Member (MGM) sharing, group buying, and gamification (illustrated by Lego's mini-program boosting DAU and tier upgrades) accelerate member acquisition
. Demonstrating continued mini-program momentum in corporate filings, Midea reported >400% YoY user growth in its unified WeChat Mini Program during H1 2025
.   

Singapore: Changi App and CapitaStar Interoperability

Jewel Changi Airport demonstrates Asia's strongest airport-mall-city super-app integration. The Changi App (actively updated with travel eSIM offers for November–December 2026) combines live flight updates, attraction pre-booking, Changi Pay single-scan e-wallet, Changi Rewards loyalty points, and online duty-free/retail commerce (iShopChangi)
. Jewel's bilingual EN/ZH website also promotes live Telegram and WhatsApp channels
. Crucially, Singapore reduces loyalty fragmentation through interoperable linking: shoppers can link Changi Rewards and CapitaLand's CapitaStar accounts to earn STAR$ across Jewel (min. S
10
𝑣
𝑖
𝑎
𝑡
ℎ
𝑒
𝐶
ℎ
𝑎
𝑛
𝑔
𝑖
𝑅
𝑒
𝑤
𝑎
𝑟
𝑑
𝑠
𝑎
𝑝
𝑝
)
𝑎
𝑛
𝑑
𝐶
𝑎
𝑝
𝑖
𝑡
𝑎
𝐿
𝑎
𝑛
𝑑
𝑚
𝑎
𝑙
𝑙
𝑠
(
𝑚
𝑖
𝑛
.
𝑆
10viatheChangiRewardsapp)andCapitaLandmalls(min.S20 via linked payment methods or S
10
𝑣
𝑖
𝑎
𝑒
𝐶
𝑎
𝑝
𝑖
𝑡
𝑎
𝑉
𝑜
𝑢
𝑐
ℎ
𝑒
𝑟
;
𝑒
𝑎
𝑟
𝑛
𝑖
𝑛
𝑔
5
𝑆
𝑇
𝐴
𝑅
10viaeCapitaVoucher;earning5STAR per S
1
𝑖
𝑛
𝑔
𝑒
𝑛
𝑒
𝑟
𝑎
𝑙
𝑟
𝑒
𝑡
𝑎
𝑖
𝑙
𝑎
𝑛
𝑑
1
𝑆
𝑇
𝐴
𝑅
1ingeneralretailand1STAR per S$1 in supermarkets, hypermarkets, specialty marts, and food courts)
.   

Retrieved public sources cover ICONSIAM (Bangkok) visitor logistics (BTS/Gold Line, free shuttle boat, SookSiam food hall) but lack disclosures on its mobile app, LINE Official Account, or indoor map vendor
. No primary digital-platform documentation was retrieved for Lotte World Mall (South Korea) or Harbour City (Hong Kong).   

Mall / Platform (Asia)	Source Type	URL	Source Date
China Malls in 2026 (K11/SKP/Taikoo Li)	Agency analysis (fashionchinaagency.com)	https://fashionchinaagency.com/go-digital-new-challenge-shopping-mall-china/	2026
WeChat Loyalty & Joy City	Consultancy blog (thoughtworks.com)	https://www.thoughtworks.com/insights/blog/customer-experience/leverage-wechat-quickly-start-loyalty-program-china	Apr 20, 2022
Wanda Plaza Parking MP	UX research (nngroup.com)	https://www.nngroup.com/articles/wechat-mini-programs/	Not specified
K11 Go HK / Azoya SaaS	Trade media (marketech-apac.com)	https://marketech-apac.com/azoya-launches-turnkey-social-commerce-suite-to-assist-k11-presence-in-gba/	Not specified
Midea H1 2025 WeChat MP	Corporate financial filing	https://www.midea.com.cn/content/dam/mideacn-aem/%E6%8A%95%E8%B5%84%E8%80%85%E5%85%B3%E7%B3%BBen/%E8%8B%B1%E6%96%87%E8%B4%A2%E5%8A%A1%E6%8A%A5%E5%91%8A/2025/%E7%BE%8E%E7%9A%84%E9%9B%86%E5%9B%A2-2025%E5%8D%8A%E5%B9%B4%E5%BA%A6%E6%8A%A5%E5%91%8A-%E8%8B%B1%E6%96%87%E7%89%88-.pdf.coredownload.inline.pdf	H1 2025
Changi App	Official airport/mall site	https://www.changiairport.com/en/help/changi-app.html	Nov–Dec 2026 promo
Jewel Changi Website	Official mall website	https://www.jewelchangiairport.com/	2026
CapitaStar × Changi Link	Official loyalty site	https://www.capitastar.com/sg/en/contact-us.html	Not specified
Jewel Visitor Guide	OTA guide (ca.trip.com)	https://ca.trip.com/guide/attraction/jewel-changi-airport.html	June 29, 2026
8. Best Practices, Anti-Patterns, and Strategic Trade-Offs

Comparing deployments across all six regions highlights clear operational patterns separating durable, high-adoption platforms from costly digital dead ends.

Best Practices

Zero-install entry for high-frequency utility tasks: Parking prepayment, indoor wayfinding, and loyalty signup achieve broader reach when delivered via browser-based QR maps (Mapwise, Mapxus), Telegram bots (@mega_rus_bot), bank-app QR codes (Asia Mall × MBank), or WeChat Mini-Programs (Wanda Plaza, Joy City) rather than requiring an app-store download first
.   

Tie loyalty points directly to parking and everyday friction: Across Russia (AFI CLUB), Kazakhstan (Smart Plaza), Kyrgyzstan (Asia Mall), Turkey (Zorlu World), and China (Joy City), parking fee offsets and LPR/QR exit convenience consistently anchor repeat digital usage
.   

Automate tenant sales collection and close the feedback loop: Automated POS/fiscal collection (AUSS/Watcom at Dostyk Plaza) and structured mobile portals with deadline locks (Kinexio, Chainels) yield reliable turnover data (supporting turnover-rent alignment) while feeding actionable shopper insights back to tenants
.   

Use OCR receipt scanning or linked wallets instead of manual entry: SHARE's OCR receipt scanner and CapitaStar/Changi Rewards account linking remove the manual friction that suppresses receipt-upload loyalty adoption
.   

Host carrier-agnostic pickup hubs instead of competing with e-commerce: Täby Centrum's multi-carrier parcel hub (Postnord, Budbee, Instabox, DHL) paired with fitting rooms converts online fulfillment and returns into in-mall dwell time without landlord software overhead
.   

Anti-Patterns

Building a standalone landlord-owned online marketplace: URW's exclusion of OneMarket from its core merger synergies (2019) and the subsequent winding down of the OneMarket Limited entity record (Feb 2021) underscore the operational difficulty of aggregating fragmented tenant inventories into a mall-run platform
.   

Over-collecting PII during basic app onboarding: Smart Plaza user reviews protesting mandatory city, DOB, gender, full name, email, and phone fields illustrate how aggressive form-filling deters casual loyalty signups
.   

Static, siloed mall websites without live ops sync: Hard-coded directories, outdated copyright banners (e.g., 2022 footers), and disconnected floor maps force staff to duplicate edits across web, kiosks, and apps
.   

Unreliable payment-terminal QR flows: App crashes at parking exit gates create acute real-world bottlenecks and one-star reviews faster than almost any missing feature
.   

Offline-only loyalty silos disconnected from online channels: Restricting point redemption strictly to physical desks or ignoring cross-mall linking (unlike CapitaStar × Changi Rewards) caps program reach and data completeness
.   

9. Key Digital Trends (2024–2026)

Agentic Commerce and Zero-Click Customer Concierges: Retail technology coverage from NRF 2026 (nedap.com, dunnhumby.com) highlights the shift from "search and scroll" interfaces to AI customer agents that interpret constraints (events, budget, availability) and assemble carts automatically. Industry figures cited by dunnhumby report nearly 80% of consumers are open to AI-personalized experiences and 82% are willing to share detailed data to enable them—though zero-click checkout still represents a small minority of journeys in 2026
. For malls, this raises the value of real-time, machine-readable tenant directory and inventory feeds over static PDFs
.   

AI-Targeted Retail Media and In-Mall Audio Expansion: Malls are shifting media monetization from static screen rentals toward AI-driven audience targeting close to the point of purchase (Westfield Rise across 78 URW centers), expanding into programmatic in-mall audio networks via the Westfield Rise + Azerion exclusive partnership announced June 25, 2026
.   

AI-Enhanced Property Operations and Consolidation: Following its MyTAG acquisition and February 20, 2025 rebrand to Kinexio, Mallcomm added AI-powered sales insights (December 4, 2024) to turn daily tenant turnover streams into leasing and asset-curation recommendations
. Concurrently, mapping platforms such as MapsIndoors deploy AI automation to update floor plans with minimal manual redrawing
.   

RFID, Automation, and Store-Level Visibility: Rising labor costs are pushing RFID beyond stock counts into automated stockroom-to-floor replenishment, fitting-room conversion analytics, and consumer-facing availability checks (nedap.com, Jan 2026)
.   

The "Great Enclosure" Around First-Party Data: As generative AI scraping drives legal pushback and anti-bot hardening (Device-Bound Session Credentials, Google Play Integrity, behavioral biometrics), authenticated first-party mall loyalty ecosystems become strategically more defensible assets for landlords and brand partners
.   

EV Charging, Smart Parking, and Wellness Infrastructure: Upgraded flagships increasingly pair app-connected EV charging (TokBor at Tashkent City Mall), LPR/QR contactless parking, indoor air quality monitors, and multi-sensory experiential spaces to offset projected non-food retail headwinds
.
