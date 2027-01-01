const CACHE = "study-dashboard-v100";

const STATIC_ASSETS = [
    "index.html",
    "css/style.css",
    "js/firebase.js",
    "js/auth.js",
    "js/dashboard.js",
    "js/subject-registry.js",
    "js/subject.js",
    "manifest.json",
    "subjects/maths.html",
    "subjects/addmaths.html",
    "subjects/science.html",
    "subjects/physics.html",
    "subjects/chemistry.html",
    "subjects/biology.html",
    "subjects/english.html",
    "subjects/chinese.html",
    "subjects/malay.html",
    "subjects/moral.html",
    "subjects/history.html",
    "subjects/geografi.html",
    "subjects/rekabentuk.html",
    "subjects/seni.html",
    "subjects/storybooks.html",
    "subjects/tradingbooks.html",
    "subjects/motivationbooks.html",
    "subjects/network.html",
    "subjects/databases.html",
    "networking/wireshark_dba_guide.html",
    "networking/spn-kerberos-lesson-learned_2.html",
    "daily-progress.html",
    "js/daily-progress.js",
    "history/melaka_chapter5.html",
    "history/chapter7.html",
    "history/t2_chapter4.html",
    "history/t2_chapter8.html",
    "history/t2_chapter9.html",
    "history/t2_chapter10.html",
    "history/t2_Sejarah_Bab6_Johor_Riau.html",
    "malay/t2-drama-mahkamah.html",
    "malay/t2-cerpen-menuai_emas_v2.html",
    "malay/t2-cerpen-talia_dan_raksasa_qadqad_exam.html",
    "malay/t2-sajak-roti-kssm_form2_trilingual_exam_master.html",
    "malay/t2-sajak-roti-note2.html",
    "malay/t2-sajak-roti-note2.png",
    "malay/t2-sajak-pada_sekuntum_mawar_note1.html",
    "malay/t2-sajak-pada_sekuntum_mawar_note2.png",
    "malay/t2-sajak-kucari_damai_di_sini.html",
    "malay/t2-pantun-nasihat_trilingual_exam.html",
    "malay/t2-pantun_kasih_sayang_trilingual_exam.html",
    "malay/form3_BM_Tema1.html",
    "malay/BM_Tingkatan3_Tema2.html",
    "rbt/KSSM_Form2_RBT_Teknologi_Pembuatan_Final_Exam.html",
    "rbt/t2_akuaponik.html",
    "rbt/t2_elektronik.html",
    "rbt/t2_elektrik.html",
    "rbt/t2_chapter_mekanikal.html",
    "rbt/form2_rbt_reka_bentuk_mekanikal_trilingual.html",
    "rbt/Form_2_RBT_Reka_Bentuk_Mekanikal_note3.html",
    "rbt/form2_kssm_rbt_reka_bentuk_makanan_trilingual.html",
    "rbt/Form3_Bab1.html",
    "rbt/RBT_Form3_Bab2_Trilingual.html",
    "rbt/RBT_Form3_Bab3.html",
    "english/T4_T5_english_grammar.html",
    "addmaths/form4-chapter2-quadratic-functions.html",
    "addmaths/form4-chapter3-system-of-equations.html",
    "addmaths/form4-chapter4-indices-surds-logs.html",
    "addmaths/form5-add-maths-review-all-guide.html",
    "addmaths/Form5_AddMaths_Chapter1_Pelangi.html",
    "maths/Form4_Mathematics_Chapter4.html",
    "maths/Form4_Mathematics_Chapter5.html",
    "maths/Form5_Chapter1_Variation.html",
    "maths/Form5_Chapter2_Matrices_Bilingual.html",
    "maths/Form5_Chapter3_Insurance_Bilingual.html",
    "maths/Form5_Chapter4_Taxation_Bilingual.html",
    "maths/Form5_Chapter5_Transformations_Bilingual.html",
    "maths/Form5_Chapter6_Trigonometry_Bilingual.html",
    "maths/form5-chapter7.html",
    "maths/T5_Maths_Chapter_8.html",
    "physics/t4-ch1-measurement.html",
    "physics/t4-ch2-force_motion-note1.html",
    "physics/t4-ch2-force-and-motion-note2.html",
    "physics/t4-ch3-gravitation.html",
    "physics/t4-ch4-heat.html",
    "chemistry/t4_chapter1.html",
    "biology/biology_chapter8.html",
    "biology/Form4_Biology_Chapter1_Bilingual.html",
    "biology/Form4_Biology_Chapter2_Bilingual.html",
    "biology/Form4_Biology_Chapter3_Bilingual.html",
    "chinese/zh_030.html",
    "chinese/zh_031.html",
    "chinese/zh_032.html",
    "chinese/t2-古诗10-长歌行-exam_prep.html",
    "chinese/t2-古诗11论诗五首其二.html",
    "chinese/t2-古诗-渔歌子.html",
    "chinese/t2-古诗-过零丁洋.html",
    "chinese/t2-古诗-池上二绝·其一.html",
    "chinese/t2-古诗-暮江吟.html",
    "chinese/form3_chinese_unit2.html",
    "chinese/Form3_Chinese_Unit3.html",
    "science/Form3_Science_Chapter1_Complete_Bilingual_v1_1.html",
    "science/t3_chapter2_respiration_study.html",
    "science/Form3_Science_Chapter3_Transportation.html",
    "science/Form3_Science_Chapter4_Reactivity_of_Metals_v1_0.html",
    "science/Form3_Science_Chapter5_Thermochemistry_v1_0.html",
    "science/Form3_Science_Chapter6_Bilingual_Guide_v1_0.html",
    "science/form3_science_ch7_energy_power_v1.html",
    "science/Form3_Science_Chapter8_Radioactivity_Bilingual.html",
    "science/Form3_Science_Chapter9_Space_Weather_EN_ZH_v1.0.html",
    "science/Form3_Science_Chapter10_Space_Exploration_v1.0.html",
    "science/form2_science_chapter9_heat.html",
    "science/t2_Chapter7-Electricity-Magnetism.html",
    "science/t2_science_chapter7_note2.html",
    "science/t2_Chapter8-Force-and-Motion.html",
    "science/22_science_ch8_force_motion_note2.html",
    "science/t2_science_ch8_force_motion_note3.html",
    "science/t2_chapter10_sound_waves.html",
    "science/t2_science_ch10_sound_waves_bilingual-note2.html",
    "science/t2_kssm_chapter13_meteoroid_asteroid_comet.html",
    "science/t2_chapter13_note2.html",
    "science/form2_science_chapter12_solar_system_bilingual.html",
    "science/t2_science_chapter11_stars_and_galaxies_bilingual.html",
    "science/form2_science_chapter6_acid_alkali_bilingual.html",
    "science/t2_science_chapter_5_water_solution_bilingual_EN_ZH.html",
    "moral/t2_moral_unit14.html",
    "moral/t2_Unit14_PersediaanPeperiksaanAkhir.html",
    "moral/t2_Unit14_KonflikIdentitiDiri.html",
    "moral/t2_moral_unit13.html",
    "moral/t2_Unit13_PersediaanPeperiksaanAkhir.html",
    "moral/t2_moral_unit11.html",
    "moral/t2_unit11-kssm_adab-tempat-awam.html",
    "moral/t2_Unit11_PersediaanPeperiksaanAkhir.html",
    "moral/t2_moral_unit10.html",
    "moral/t2_Unit10_PersediaanPeperiksaanAkhir.html",
    "moral/t2_moral_unit9.html",
    "moral/t2_Unit9_PersediaanPeperiksaanAkhir.html",
    "moral/t2_moral_unit15.html",
    "moral/t2_Unit15_PersediaanPeperiksaanAkhir.html",
    "moral/t2_Unit15_HakAsasiManusia.html",
    "moral/t2_moral_unit12.html",
    "moral/t2_Unit12_PersediaanPeperiksaanAkhir.html",
    "moral/t2_moral_unit7_masyarakat_penyayang_trilingual.html",
    "moral/t2_Unit7_PersediaanPeperiksaanAkhir.html",
    "moral/form2_moral_unit8_public_services_trilingual.html",
    "moral/t2_Unit8_PersediaanPeperiksaanAkhir.html",
    "story/inertia-growth-notes.html",
    "story/difficult-people-field-guide.html",
    "story/tao-te-ching-chapters-1-6.html",
    "story/atomic-habits-ch1.html"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache => cache.addAll(STATIC_ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", event => {
    // Only handle GET requests for same-origin or static CDN assets
    if (event.request.method !== "GET") return;

    // Network-first for Firestore API calls so data stays fresh
    if (event.request.url.includes("firestore.googleapis.com")) return;

    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;
            return fetch(event.request).then(response => {
                if (response.ok) {
                    const clone = response.clone();
                    caches.open(CACHE).then(cache => cache.put(event.request, clone));
                }
                return response;
            });
        })
    );
});
