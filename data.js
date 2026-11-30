window.ATLAS = {
  "papers": {
    "gray2021": {
      "id": "gray2021",
      "label": "Gray et al. · 2021",
      "summary": "Manikin measurements found degraded envelope ITDs from asymmetric channel selection and reduced ILDs at high levels from amplitude saturation.",
      "status": "Primary abstract checked",
      "title": "Transmission of Binaural Cues by Bilateral Cochlear Implants: Examining the Impacts of Bilaterally Independent Spectral Peak-Picking, Pulse Timing, and Compression",
      "doi": "10.1177/23312165211030411",
      "source": "https://pubmed.ncbi.nlm.nih.gov/34293981/",
      "verified": true,
      "review": {
        "Research question": "How faithfully are acoustic binaural cues transmitted by independent clinical processors?",
        "Participants and design": "Acoustic manikin and bilateral CI processor output recordings; not a perceptual experiment.",
        "Main findings": "Asymmetric spectral peak selection degraded envelope ITDs away from the midline; saturation reduced ILDs at high levels.",
        "Unresolved research questions": "Does eliminating hardware timing discrepancies improve real-world perception, and how much additional coordination of sound coding is needed?"
      },
      "pmid": "34293981",
      "year": 2021,
      "journal": "Trends Hear",
      "citation": "Gray WO, Mayo PG, Goupell MJ, Brown AD (2021). Transmission of Binaural Cues by Bilateral Cochlear Implants: Examining the Impacts of Bilaterally Independent Spectral Peak-Picking, Pulse Timing, and Compression. Trends Hear, 25, 23312165211030411.",
      "kind": "Device measurement",
      "plain": "The researchers put two everyday CI processors on a dummy head and recorded what came out. Because each processor picks its loudest channels on its own, the left and right ears often got different channels, which scrambled the envelope timing cue (ITD) for sounds off to the side. Loud sounds also squashed the loudness difference cue (ILD).",
      "card": {
        "question": "Do two independent clinical processors pass on the ITDs and ILDs that reach the microphones?",
        "changed": [
          "sound location",
          "presentation level",
          "speech vs non-speech sounds"
        ],
        "measured": [
          "electrical ITDs and ILDs at the processor outputs vs at the ears"
        ],
        "who": "Acoustic manikin fitted with bilateral CI processors (no listeners)",
        "finding": "Independent peak-picking degraded envelope ITDs off the midline; level mapping shrank ILDs at high levels; pulse-timing ITDs drifted with the unsynchronized clocks."
      }
    },
    "dennison": {
      "id": "dennison",
      "label": "Dennison et al. · 2022",
      "summary": "Hardware synchronization alone did not significantly improve group localization or spatial release from masking.",
      "status": "Primary publication checked",
      "title": "The Impact of Synchronized Cochlear Implant Sampling and Stimulation on Free-Field Spatial Hearing Outcomes: Comparing the ciPDA Research Processor to Clinical Processors",
      "doi": "10.1097/AUD.0000000000001179",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9174346/",
      "verified": true,
      "review": {
        "Research question": "Does bilateral hardware synchronization alone improve functional spatial hearing?",
        "Participants and design": "Ten bilateral CI listeners compared synchronized and clinical processors without deliberate spatial cue enhancement.",
        "Main findings": "No significant localization improvement (p = 0.62) or group spatial-release-from-masking improvement (p = 0.21).",
        "Unresolved research questions": "Can deliberate binaural sound coding improve access and outcomes beyond shared hardware?"
      },
      "pmid": "34882619",
      "year": 2022,
      "journal": "Ear Hear",
      "citation": "Dennison SR, Jones HG, Kan A, Litovsky RY (2022). The Impact of Synchronized Cochlear Implant Sampling and Stimulation on Free-Field Spatial Hearing Outcomes: Comparing the ciPDA Research Processor to Clinical Processors. Ear Hear, 43(4), 1262-1272.",
      "kind": "Human behavior",
      "plain": "This study asked a simple question: if the two implants share one clock, do people localize better? Ten bilateral CI users tried a synchronized research processor and their own clinical processors. Syncing the hardware alone did not make a significant difference.",
      "card": {
        "question": "Does synchronizing the two processors' hardware, without changing the coding strategy, improve spatial hearing?",
        "changed": [
          "synchronized research processor (ciPDA) vs clinical processors"
        ],
        "measured": [
          "free-field localization error",
          "spatial release from masking"
        ],
        "who": "10 adult bilateral CI users",
        "finding": "No significant change in localization (p = 0.62) or spatial release from masking (p = 0.21)."
      }
    },
    "bernstein2002": {
      "id": "bernstein2002",
      "label": "Bernstein & Trahiotis · 2002",
      "summary": "Transposed stimuli can improve high-frequency ITD sensitivity.",
      "status": "PubMed record and abstract checked",
      "title": "Enhancing sensitivity to interaural delays at high frequencies by using \"transposed stimuli\"",
      "doi": "10.1121/1.1497620",
      "source": "https://pubmed.ncbi.nlm.nih.gov/12243151/",
      "verified": true,
      "pmid": "12243151",
      "year": 2002,
      "journal": "J Acoust Soc Am",
      "citation": "Bernstein LR, Trahiotis C (2002). Enhancing sensitivity to interaural delays at high frequencies by using \"transposed stimuli\". J Acoust Soc Am, 112(3 Pt 1), 1026-36.",
      "kind": "Human behavior",
      "plain": "Normal-hearing people are usually bad at timing cues in high-pitched sounds. The authors built 'transposed' high-frequency sounds whose envelopes mimic what low frequencies give the ear, and timing sensitivity became as good as with low tones. This showed the shape of the envelope, not just its timing, matters.",
      "card": {
        "question": "Is poor high-frequency ITD sensitivity caused by the binaural system itself or by how the ear processes the sound?",
        "changed": [
          "stimulus type (low tone, SAM tone, transposed tone)",
          "modulation rate"
        ],
        "measured": [
          "ITD discrimination threshold"
        ],
        "who": "Normal-hearing adults",
        "finding": "Transposed stimuli gave much better thresholds than SAM tones, equal to or better than low tones at 64 and 128 Hz."
      }
    },
    "laback2007": {
      "id": "laback2007",
      "label": "Laback et al. · 2007",
      "summary": "Pulse rate and the contribution of onset versus ongoing ITDs.",
      "status": "PubMed record and abstract checked",
      "title": "Lateralization discrimination of interaural time delays in four-pulse sequences in electric and acoustic hearing",
      "doi": "10.1121/1.2642280",
      "pmid": "17471732",
      "year": 2007,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/17471732/",
      "citation": "Laback B, Majdak P, Baumgartner WD (2007). Lateralization discrimination of interaural time delays in four-pulse sequences in electric and acoustic hearing. J Acoust Soc Am, 121(4), 2182-91.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Using short trains of four pulses, the authors put the timing difference in different pulses (first, middle, last, or all) to see where CI users pick it up. Some CI users could use timing in the middle pulses, even at 400 to 800 pulses per second, so the exact timing of pulses matters.",
      "card": {
        "question": "Which pulses in a short train carry usable ITD information, and how does pulse rate change that?",
        "changed": [
          "which pulses carry the ITD (onset, ongoing, offset, all)",
          "pulse rate 100 to 800 pps"
        ],
        "measured": [
          "ITD lateralization discrimination"
        ],
        "who": "4 bilateral CI users; 5 normal-hearing listeners with a CI simulation",
        "finding": "Onset sensitivity rose with rate for most; ongoing sensitivity varied a lot by person (one CI user up to 800 pps)."
      }
    },
    "laback2011": {
      "id": "laback2011",
      "label": "Laback et al. · 2011",
      "summary": "Envelope off-time, slope and peak level can shape sensitivity to envelope ITDs.",
      "status": "Abstract checked · detailed reading notes available",
      "title": "Effects of envelope shape on interaural envelope delay sensitivity in acoustic and electric hearing",
      "doi": "10.1121/1.3613704",
      "source": "https://pubmed.ncbi.nlm.nih.gov/21895091/",
      "verified": true,
      "citation": "Laback, B., Zimmermann, I., Majdak, P., Baumgartner, W.-D., & Pok, S.-M. (2011). JASA, 130(3), 1515–1529.",
      "review": {
        "Scientific background": "Transposed tones can improve high-frequency envelope ITD sensitivity relative to sinusoidal amplitude modulation. Which envelope properties account for this advantage?",
        "Research question": "How do the silent interval, envelope slope, and peak level affect envelope ITD discrimination in acoustic and electric hearing?",
        "Participants and design": "Nine listeners with typical hearing and seven CI listeners; high-rate carriers with approximately 27-Hz trapezoidal modulation. Psychophysical ITD discrimination.",
        "Main findings": "Longer off-times improved sensitivity in both groups (up to 12 ms in typical hearing and 20 ms in CI listeners in the tested conditions). A steeper slope improved sensitivity in typical hearing, with no systematic slope effect in the CI group. Higher peak level also benefited typical-hearing performance.",
        "Authors’ interpretation": "CI processing that increases envelope off-time and peak level could improve envelope ITD sensitivity.",
        "Alternative explanations and limitations": "Peripheral temporal coding, level or loudness effects and central processing may contribute. Behavioral thresholds alone cannot localize the mechanism. This pilot entry is based on the publication abstract; full statistical and methodological extraction remains pending.",
        "Relevance": "Motivates comparing stimulus representations and pairing behavioral measurements with complementary measures. It does not establish a unique TFS mechanism or neural recovery.",
        "Relationship to previous studies": "Bernstein & Trahiotis (2002) showed better high-frequency ITD sensitivity with transposed envelopes. Laback separated off-time, slope and peak level to investigate why.",
        "Stimulus generation and paradigm": "Reading notes describe trapezoidal envelopes on a logarithmic scale, 27.3-Hz modulation, 8,727-Hz acoustic carrier and 1,515-pps electrical carrier. Carrier timing remained aligned; the envelope delay was varied. Acoustic comparisons controlled RMS or peak level; the CI stimuli were loudness balanced and centered.",
        "Statistical findings": "From the supplied review notes: CI off-time main effect p < 0.0001; slope main effect p = 0.21; off-time × slope p = 0.039. The acoustic interaction was not significant in the two level conditions. These values are reading-note transcriptions pending independent full-text checking.",
        "Unresolved research questions": "Why do slope effects differ descriptively across groups? Possible explanations include effective excitation, saturation, carrier rate, transient coding and interaural asymmetry. None is directly established by the behavioral results."
      },
      "reviewDocument": "reviews/laback-2011.html",
      "pmid": "21895091",
      "year": 2011,
      "journal": "J Acoust Soc Am",
      "kind": "Human behavior",
      "plain": "The authors took the envelope shape apart piece by piece (the silent gap, the steepness, the peak loudness) to see which part helps timing cues. Longer silent gaps helped both normal-hearing and CI listeners; steeper slopes only helped normal hearing.",
      "card": {
        "question": "Which envelope features make envelope ITDs easier to detect?",
        "changed": [
          "envelope off-time (silent gap)",
          "attack slope",
          "peak level"
        ],
        "measured": [
          "envelope ITD discrimination threshold"
        ],
        "who": "9 normal-hearing and 7 bilateral CI adults",
        "finding": "Longer off-time helped both groups (up to 12 ms NH, 20 ms CI); steeper slope helped NH only; a 27-pps pulse train beat every trapezoid in CI users."
      }
    },
    "anderson2019": {
      "id": "anderson2019",
      "label": "Anderson et al. · 2019",
      "summary": "Intracranial lateralization across fine-structure and envelope rates in younger and older typical-hearing and bilateral CI listeners; ITD and ILD rate dependencies provide behavioral constraints on models.",
      "status": "Publication record / abstract checked",
      "title": "Effects of rate and age in processing interaural time and level differences in normal-hearing and bilateral cochlear-implant listeners",
      "source": "https://pubmed.ncbi.nlm.nih.gov/31795662/",
      "doi": "10.1121/1.5130384",
      "verified": true,
      "review": {
        "Research question": "How do age, stimulation rate and hearing mode influence lateralization using ITDs and ILDs?",
        "Participants and design": "Acoustic and electrical lateralization tasks in younger and older typical-hearing and bilateral CI groups.",
        "Relevance": "Compare modeled neural responses against cue-specific behavioral patterns; lateralization range is not the same as a discrimination threshold. Model agreement would not uniquely identify the mechanism."
      },
      "pmid": "31795662",
      "year": 2019,
      "journal": "J Acoust Soc Am",
      "citation": "Anderson SR, Easter K, Goupell MJ (2019). Effects of rate and age in processing interaural time and level differences in normal-hearing and bilateral cochlear-implant listeners. J Acoust Soc Am, 146(5), 3232.",
      "kind": "Human behavior",
      "plain": "This study asked how far left or right a sound seems to move with timing or loudness cues, at different rates, in younger and older listeners with and without CIs. Age mattered: older listeners had a smaller left-right range, so comparisons between groups need to account for age.",
      "card": {
        "question": "How do stimulation rate and age affect ITD and ILD lateralization in NH and bilateral CI listeners?",
        "changed": [
          "fine-structure rate",
          "envelope rate",
          "cue (ITD vs ILD)",
          "listener age"
        ],
        "measured": [
          "lateralization range"
        ],
        "who": "Younger and older NH adults; bilateral CI adults (direct stimulation)",
        "finding": "ITD range fell above 100 Hz; ILD range grew with rate in CI users; older listeners had smaller ranges, and CI users declined faster at 300 pps."
      }
    },
    "carlyon2025": {
      "id": "carlyon2025",
      "label": "Carlyon et al. · 2025",
      "summary": "Review of biological limits and the potential influence of stimulation experience on temporal perception.",
      "status": "PubMed record and abstract checked",
      "title": "Limitations on Temporal Processing by Cochlear Implant Users: A Compilation of Viewpoints",
      "doi": "10.1177/23312165251317006",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12076235/",
      "verified": true,
      "pmid": "40095543",
      "year": 2025,
      "journal": "Trends Hear",
      "citation": "Carlyon RP, Deeks JM, Delgutte B, Chung Y, Vollmer M, Ohl FW, et al. (2025). Limitations on Temporal Processing by Cochlear Implant Users: A Compilation of Viewpoints. Trends Hear, 29, 23312165251317006.",
      "kind": "Review / viewpoints",
      "plain": "Seven expert groups each give their view on why CI users struggle with timing cues, whether training or experience can change it, and what experiments would settle the disagreements. A good map of where the field agrees and where it argues.",
      "card": {
        "question": "What limits temporal processing in CI users, and can it be changed by experience or training?",
        "who": "Expert opinion pieces (human and animal evidence)",
        "finding": "Areas of agreement and controversy are laid out, with proposed experiments to resolve them."
      }
    },
    "kapfer2002": {
      "id": "kapfer2002",
      "label": "Kapfer et al. · 2002",
      "summary": "Experience-dependent refinement of inhibitory inputs to binaural neurons.",
      "status": "PubMed record and abstract checked",
      "title": "Experience-dependent refinement of inhibitory inputs to auditory coincidence-detector neurons",
      "doi": "10.1038/nn810",
      "pmid": "11850629",
      "year": 2002,
      "journal": "Nat Neurosci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/11850629/",
      "citation": "Kapfer C, Seidl AH, Schweizer H, Grothe B (2002). Experience-dependent refinement of inhibitory inputs to auditory coincidence-detector neurons. Nat Neurosci, 5(3), 247-53.",
      "verified": true,
      "kind": "Animal physiology",
      "plain": "In gerbils, inhibitory inputs onto the brainstem's timing-detector neurons get rearranged during development, but only if the animal hears normally. Early hearing experience shapes the timing circuit itself.",
      "card": {
        "question": "Does the arrangement of inhibitory inputs on ITD-detecting neurons depend on hearing experience?",
        "changed": [
          "species (low-frequency vs not)",
          "early acoustic experience"
        ],
        "measured": [
          "location of inhibitory synapses on MSO neurons"
        ],
        "who": "Gerbils and other mammals",
        "finding": "Inhibitory inputs are refined during development in an experience-dependent way, only in animals that use ITDs."
      }
    },
    "litovsky2012": {
      "id": "litovsky2012",
      "label": "Litovsky et al. · 2012",
      "summary": "Early acoustic hearing experience is associated with ITD sensitivity.",
      "status": "PubMed record and abstract checked",
      "title": "Studies on bilateral cochlear implants at the University of Wisconsin's Binaural Hearing and Speech Laboratory",
      "doi": "10.3766/jaaa.23.6.9",
      "pmid": "22668767",
      "year": 2012,
      "journal": "J Am Acad Audiol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/22668767/",
      "citation": "Litovsky RY, Goupell MJ, Godar S, Grieco-Calub T, Jones GL, Garadat SN, et al. (2012). Studies on bilateral cochlear implants at the University of Wisconsin's Binaural Hearing and Speech Laboratory. J Am Acad Audiol, 23(6), 476-94.",
      "verified": true,
      "kind": "Review (lab overview)",
      "plain": "An overview of one lab's bilateral CI work in adults and children. Key themes: the two clinical processors are not coordinated so timing cues are lost, research processors can restore them, and age at onset of deafness shapes how well people use them.",
      "card": {
        "question": "What does a decade of bilateral CI research in one lab show about spatial hearing in adults and children?",
        "who": "Summary of many studies (adults and children aged 2 to 14)",
        "finding": "Uncoordinated processors withhold binaural cues; onset age and bilateral experience shape binaural sensitivity."
      }
    },
    "hancock2013": {
      "id": "hancock2013",
      "label": "Hancock et al. · 2013",
      "summary": "Auditory deprivation and neural ITD tuning in animal models.",
      "status": "PubMed record and abstract checked",
      "title": "Congenital and prolonged adult-onset deafness cause distinct degradations in neural ITD coding with bilateral cochlear implants",
      "doi": "10.1007/s10162-013-0380-5",
      "pmid": "23462803",
      "year": 2013,
      "journal": "J Assoc Res Otolaryngol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/23462803/",
      "citation": "Hancock KE, Chung Y, Delgutte B (2013). Congenital and prolonged adult-onset deafness cause distinct degradations in neural ITD coding with bilateral cochlear implants. J Assoc Res Otolaryngol, 14(3), 393-411.",
      "verified": true,
      "kind": "Animal physiology",
      "plain": "Cats deafened from birth, cats deafened as adults for six months, and cats deafened just before testing were compared. Being born deaf cut the number of timing-sensitive neurons; a long period of deafness in adulthood instead blurred which side the neurons preferred.",
      "card": {
        "question": "Is it early-onset deafness or long duration of deafness that harms neural ITD coding?",
        "changed": [
          "deafness model (congenital, long-term adult, acute)"
        ],
        "measured": [
          "share of ITD-sensitive neurons",
          "best-ITD distribution"
        ],
        "who": "Cats with bilateral CIs; inferior colliculus recordings",
        "finding": "Congenital deafness reduced ITD-sensitive neurons; any prolonged deafness removed the normal contralateral bias."
      }
    },
    "ehlers2017": {
      "id": "ehlers2017",
      "label": "Ehlers et al. · 2017",
      "summary": "ILD sensitivity may be more consistently retained than ITD sensitivity in children with bilateral CIs.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural sensitivity in children who use bilateral cochlear implants",
      "doi": "10.1121/1.4983824",
      "pmid": "28618809",
      "year": 2017,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/28618809/",
      "citation": "Ehlers E, Goupell MJ, Zheng Y, Godar SP, Litovsky RY (2017). Binaural sensitivity in children who use bilateral cochlear implants. J Acoust Soc Am, 141(6), 4264.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Sixteen children with bilateral CIs were tested with carefully controlled timing and loudness cues. All could use loudness differences, but children born deaf had weak or no timing sensitivity, while those who had some early acoustic hearing did better.",
      "card": {
        "question": "How sensitive are children with bilateral CIs to ITDs and ILDs under controlled stimulation?",
        "changed": [
          "cue (ITD vs ILD)",
          "task (discrimination vs lateralization)"
        ],
        "measured": [
          "discrimination thresholds",
          "perceived position"
        ],
        "who": "16 children aged 9 to 17 with bilateral CIs (100 pps pulse trains)",
        "finding": "All showed ILD sensitivity; children born deaf had weak or absent ITD sensitivity."
      }
    },
    "thakkar2020": {
      "id": "thakkar2020",
      "label": "Thakkar et al. · 2020",
      "summary": "Individual variability in binaural sensitivity.",
      "status": "PubMed record and abstract checked",
      "title": "Evaluating the Impact of Age, Acoustic Exposure, and Electrical Stimulation on Binaural Sensitivity in Adult Bilateral Cochlear Implant Patients",
      "doi": "10.3390/brainsci10060406",
      "pmid": "32604860",
      "year": 2020,
      "journal": "Brain Sci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/32604860/",
      "citation": "Thakkar T, Anderson SR, Kan A, Litovsky RY (2020). Evaluating the Impact of Age, Acoustic Exposure, and Electrical Stimulation on Binaural Sensitivity in Adult Bilateral Cochlear Implant Patients. Brain Sci, 10(6).",
      "verified": true,
      "kind": "Human behavior",
      "plain": "In 46 adults with bilateral CIs, the authors looked at which life-history factors go with better timing and loudness cue use. Shorter time without hearing in both ears and longer CI experience went with better binaural sensitivity.",
      "card": {
        "question": "Which patient factors (age, acoustic exposure, CI experience) predict ITD and ILD sensitivity?",
        "changed": [
          "(observational) age, years of acoustic hearing, years of bilateral impairment, CI experience"
        ],
        "measured": [
          "ITD and ILD sensitivity"
        ],
        "who": "46 adult bilateral CI users",
        "finding": "ILD sensitivity linked to age and acoustic exposure; ITD sensitivity linked to the interplay of impairment duration and CI experience."
      }
    },
    "cleary2022": {
      "id": "cleary2022",
      "label": "Cleary et al. · 2022",
      "summary": "CT-measured interaural insertion-depth and scalar-location differences related to ITD thresholds; number-matched electrodes generally gave near-best thresholds.",
      "status": "PubMed record and abstract checked",
      "title": "The Relationship Between Interaural Insertion-Depth Differences, Scalar Location, and Interaural Time-Difference Processing in Adult Bilateral Cochlear-Implant Listeners",
      "doi": "10.1177/23312165221129165",
      "pmid": "36379607",
      "year": 2022,
      "journal": "Trends Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/36379607/",
      "citation": "Cleary M, Bernstein JGW, Stakhovskaya OA, Noble J, Kolberg E, Jensen KK, et al. (2022). The Relationship Between Interaural Insertion-Depth Differences, Scalar Location, and Interaural Time-Difference Processing in Adult Bilateral Cochlear-Implant Listeners. Trends Hear, 26, 23312165221129165.",
      "verified": true,
      "kind": "Human behavior + CT imaging",
      "plain": "CT scans showed where each electrode sits in each cochlea. Electrodes with the same number in each ear were usually close enough to give the best timing sensitivity, and people with more electrodes in the right cochlear chamber (scala tympani) did better.",
      "card": {
        "question": "Do left-right differences in electrode insertion depth or position explain ITD sensitivity?",
        "changed": [
          "interaural electrode pairing (place mismatch)"
        ],
        "measured": [
          "ITD discrimination threshold",
          "CT-based insertion depth and scalar location"
        ],
        "who": "23 postlingually deafened adult bilateral CI users",
        "finding": "Number-matched pairs (median 18 degree mismatch) gave near-best thresholds; ITD tuning across electrodes was broad; scala tympani placement helped."
      }
    },
    "rosskothen2021": {
      "id": "rosskothen2021",
      "label": "Rosskothen-Kuhl et al. · 2021",
      "summary": "Behavioral ITD sensitivity in neonatally deafened rats implanted as adults.",
      "status": "PubMed record and abstract checked",
      "title": "Microsecond interaural time difference discrimination restored by cochlear implants after neonatal deafness",
      "doi": "10.7554/eLife.59300",
      "pmid": "33427644",
      "year": 2021,
      "journal": "Elife",
      "source": "https://pubmed.ncbi.nlm.nih.gov/33427644/",
      "citation": "Rosskothen-Kuhl N, Buck AN, Li K, Schnupp JW (2021). Microsecond interaural time difference discrimination restored by cochlear implants after neonatal deafness. Elife, 10.",
      "verified": true,
      "kind": "Animal behavior",
      "plain": "Rats deafened at birth were given two implants as adults with precisely timed pulses. They quickly learned to use timing differences as small as about 50 microseconds, as well as hearing rats. This challenges the idea that missing early hearing is what makes timing cues fail.",
      "card": {
        "question": "Can animals deaf from birth learn to use ITDs if implants deliver precise pulse timing?",
        "changed": [
          "early deafness vs hearing",
          "precisely synchronized pulse-timing ITDs"
        ],
        "measured": [
          "behavioral ITD thresholds",
          "neural ITD sensitivity"
        ],
        "who": "Neonatally deafened rats implanted in adulthood",
        "finding": "Near-normal behavioral thresholds (around 50 microseconds) and strong neural ITD sensitivity."
      }
    },
    "sunwoo2021": {
      "id": "sunwoo2021",
      "label": "Sunwoo et al. · 2021",
      "summary": "Chronic bilateral stimulation and neural ITD sensitivity in deafened rabbits.",
      "status": "PubMed record and abstract checked",
      "title": "Chronic Bilateral Cochlear Implant Stimulation Partially Restores Neural Binaural Sensitivity in Neonatally-Deaf Rabbits",
      "doi": "10.1523/JNEUROSCI.1076-20.2021",
      "pmid": "33687960",
      "year": 2021,
      "journal": "J Neurosci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/33687960/",
      "citation": "Sunwoo W, Delgutte B, Chung Y (2021). Chronic Bilateral Cochlear Implant Stimulation Partially Restores Neural Binaural Sensitivity in Neonatally-Deaf Rabbits. J Neurosci, 41(16), 3651-3664.",
      "verified": true,
      "kind": "Animal physiology",
      "plain": "Rabbits deafened at birth wore two implants with sound processors while growing up. Their timing-sensitive neurons partly recovered compared with rabbits that were not stimulated, showing that experience with implants during development can help.",
      "card": {
        "question": "Can chronic bilateral CI stimulation during development reverse the effect of early deafness on neural ITD coding?",
        "changed": [
          "chronic stimulation and training vs none"
        ],
        "measured": [
          "share of ITD-sensitive neurons",
          "neural ITD sensitivity",
          "temporal coding"
        ],
        "who": "Neonatally deafened rabbits; inferior colliculus recordings",
        "finding": "ITD-sensitive neurons returned to adult-deaf levels and sensitivity partly improved; temporal coding did not."
      }
    },
    "buck2023": {
      "id": "buck2023",
      "label": "Buck et al. · 2023",
      "summary": "ITD sensitivity in implanted rats at relatively high pulse rates.",
      "status": "PubMed record and abstract checked",
      "title": "Interaural time difference sensitivity under binaural cochlear implant stimulation persists at high pulse rates up to 900 pps",
      "doi": "10.1038/s41598-023-30569-0",
      "pmid": "36882473",
      "year": 2023,
      "journal": "Sci Rep",
      "source": "https://pubmed.ncbi.nlm.nih.gov/36882473/",
      "citation": "Buck AN, Buchholz S, Schnupp JW, Rosskothen-Kuhl N (2023). Interaural time difference sensitivity under binaural cochlear implant stimulation persists at high pulse rates up to 900 pps. Sci Rep, 13(1), 3785.",
      "verified": true,
      "kind": "Animal behavior",
      "plain": "Early-deaf implanted rats kept excellent timing sensitivity up to 900 pulses per second, a rate used in clinics, and only lost it at 1800. Humans usually lose it above about 300, so the human limit may not be a hard biological ceiling.",
      "card": {
        "question": "Does ITD sensitivity collapse at clinical pulse rates?",
        "changed": [
          "pulse rate (50, 300, 900, 1800 pps)",
          "envelope shape (rectangular vs Hanning)"
        ],
        "measured": [
          "behavioral ITD thresholds"
        ],
        "who": "Neonatally deafened rats with bilateral CIs implanted as adults",
        "finding": "Very good ITD sensitivity up to 900 pps for both shapes; near zero at 1800 pps."
      }
    },
    "ehlers2016": {
      "id": "ehlers2016",
      "label": "Ehlers et al. · 2016",
      "summary": "Child–adult binaural discrimination comparisons under tested conditions.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural hearing in children using Gaussian enveloped and transposed tones",
      "doi": "10.1121/1.4945588",
      "pmid": "27106319",
      "year": 2016,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/27106319/",
      "citation": "Ehlers E, Kan A, Winn MB, Stoelb C, Litovsky RY (2016). Binaural hearing in children using Gaussian enveloped and transposed tones. J Acoust Soc Am, 139(4), 1724.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Before testing children with CIs, the authors checked normal-hearing children aged 8 to 10 with CI-like sounds. Their thresholds were already adult-like, but where they heard the sound in their head was more variable.",
      "card": {
        "question": "Are normal-hearing children's binaural abilities adult-like with CI-like stimuli?",
        "changed": [
          "stimulus type (words, Gaussian pulse trains, transposed tones)",
          "cue (ITD vs ILD)",
          "age group"
        ],
        "measured": [
          "discrimination thresholds",
          "lateralization"
        ],
        "who": "Normal-hearing children aged 8 to 10 and adults",
        "finding": "Discrimination was adult-like; lateralization was more variable in children."
      }
    },
    "winn2019": {
      "id": "winn2019",
      "label": "Winn et al. · 2019",
      "summary": "Eye tracking as a measure of cue-dependent perceptual dynamics.",
      "status": "PubMed record and abstract checked",
      "title": "Temporal dynamics and uncertainty in binaural hearing revealed by anticipatory eye movements",
      "doi": "10.1121/1.5088591",
      "pmid": "30823808",
      "year": 2019,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/30823808/",
      "citation": "Winn MB, Kan A, Litovsky RY (2019). Temporal dynamics and uncertainty in binaural hearing revealed by anticipatory eye movements. J Acoust Soc Am, 145(2), 676.",
      "verified": true,
      "kind": "Human behavior + eye tracking",
      "plain": "Listeners guessed where a cartoon ball would come out by looking there, guided by a timing or loudness cue. Eye movements showed how certainty builds up and how people change their minds, even when the final answer was right.",
      "card": {
        "question": "Can anticipatory eye movements reveal the time course of binaural decisions above threshold?",
        "changed": [
          "cue (ITD vs ILD)",
          "cue size",
          "noise frequency"
        ],
        "measured": [
          "saccade timing, corrective saccades"
        ],
        "who": "Normal-hearing adults",
        "finding": "Larger cues gave faster, steadier gaze; hard trials showed more corrections; low-frequency ITDs were quickest."
      }
    },
    "peng2020": {
      "id": "peng2020",
      "label": "Peng et al. · 2020",
      "summary": "Similar discrimination thresholds can coexist with different response dynamics.",
      "status": "PubMed record and abstract checked",
      "title": "Development of Binaural Sensitivity: Eye Gaze as a Measure of Real-time Processing",
      "doi": "10.3389/fnsys.2020.00039",
      "pmid": "32733212",
      "year": 2020,
      "journal": "Front Syst Neurosci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/32733212/",
      "citation": "Peng ZE, Kan A, Litovsky RY (2020). Development of Binaural Sensitivity: Eye Gaze as a Measure of Real-time Processing. Front Syst Neurosci, 14, 39.",
      "verified": true,
      "kind": "Human behavior + eye tracking",
      "plain": "Children and adults had similar timing thresholds, but children's eyes switched back and forth more before they decided. Same score, different path to the answer.",
      "card": {
        "question": "Is children's ITD processing mature beyond their thresholds?",
        "changed": [
          "age group",
          "ITD size"
        ],
        "measured": [
          "ITD JND",
          "gaze fixation changes"
        ],
        "who": "Normal-hearing children 8 to 14 and young adults",
        "finding": "Adult-like JNDs but more fixation changes (uncertainty) in children."
      }
    },
    "kipping2022": {
      "id": "kipping2022",
      "label": "Kipping & Nogueira · 2022",
      "summary": "Single-fiber electric-acoustic stimulation model.",
      "status": "PubMed record and abstract checked",
      "title": "A Computational Model of a Single Auditory Nerve Fiber for Electric-Acoustic Stimulation",
      "code": "https://github.com/APGDHZ/Single-fiber-EAS-model",
      "doi": "10.1007/s10162-022-00870-2",
      "pmid": "36333573",
      "year": 2022,
      "journal": "J Assoc Res Otolaryngol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/36333573/",
      "citation": "Kipping D, Nogueira W (2022). A Computational Model of a Single Auditory Nerve Fiber for Electric-Acoustic Stimulation. J Assoc Res Otolaryngol, 23(6), 835-858.",
      "verified": true,
      "kind": "Computational model",
      "plain": "A computer model of a single auditory nerve fiber that can be driven by electrical pulses, sound, or both at once. It is built for people with some natural hearing left in the implanted ear, and outside the bilateral CI scope, but useful as a modeling tool.",
      "card": {
        "question": "How do electric and acoustic stimulation interact in one auditory nerve fiber?",
        "changed": [
          "coupled vs uncoupled electric-acoustic model"
        ],
        "measured": [
          "simulated thresholds, rates, latency, jitter, vector strength"
        ],
        "who": "Computational model compared with published data",
        "finding": "Refractoriness causes electric and acoustic spikes to suppress each other."
      }
    },
    "dennison2024": {
      "id": "dennison2024",
      "label": "Dennison et al. · 2024",
      "title": "A Mixed-Rate Strategy on a Bilaterally-Synchronized Cochlear Implant Processor Offering the Opportunity to Provide Both Speech Understanding and Interaural Time Difference Cues",
      "doi": "10.3390/jcm13071917",
      "source": "https://pubmed.ncbi.nlm.nih.gov/38610682/",
      "verified": true,
      "status": "Primary abstract checked",
      "summary": "Mixed-rate coding on synchronized hardware used low-rate channels for ITDs and high-rate channels for speech; nine listeners showed similar task performance to the control strategy.",
      "review": {
        "Research question": "Can low-rate ITD coding coexist with high-rate speech coding?",
        "Main findings": "Performance was similar for the tested control and mixed-rate strategies.",
        "Unresolved research questions": "How should timing information be represented so that it can be used effectively?"
      },
      "pmid": "38610682",
      "year": 2024,
      "journal": "J Clin Med",
      "citation": "Dennison SR, Thakkar T, Kan A, Svirsky MA, Azadpour M, Litovsky RY (2024). A Mixed-Rate Strategy on a Bilaterally-Synchronized Cochlear Implant Processor Offering the Opportunity to Provide Both Speech Understanding and Interaural Time Difference Cues. J Clin Med, 13(7).",
      "kind": "Human behavior",
      "plain": "A 'mixed-rate' strategy sent timing cues on a few slow channels and speech on the remaining fast channels, on a synchronized processor. It worked technically, and speech and localization were about the same as with the control strategy.",
      "card": {
        "question": "Can low-rate ITD channels coexist with high-rate speech channels on a synchronized processor?",
        "changed": [
          "mixed-rate vs control strategy"
        ],
        "measured": [
          "speech understanding",
          "ITD-based location judgments"
        ],
        "who": "9 bilateral CI users (CCi-MOBILE processor)",
        "finding": "Similar performance for both strategies on both tasks."
      }
    },
    "laback2015": {
      "id": "laback2015",
      "label": "Laback et al. · 2015",
      "title": "Perception and coding of interaural time differences with bilateral cochlear implants",
      "summary": "Review of human ITD sensitivity, rate and envelope effects, place matching, electrical nerve activation and hearing history; organizes stimulus representation and links it to neural mechanisms.",
      "source": "https://doi.org/10.1016/j.heares.2014.10.004",
      "status": "Supplied review text consulted",
      "verified": true,
      "doi": "10.1016/j.heares.2014.10.004",
      "citation": "Laback, B., Egger, K., & Majdak, P. (2015). Hearing Research, 322, 138–150.",
      "review": {
        "Scientific background": "Clinical CI coding generally does not preserve acoustic fine-structure ITDs. Even with direct controlled stimulation, sensitivity varies substantially.",
        "Main findings": "Figure 2 compiles low-rate electric ITD thresholds across studies (median 144 µs versus 11.5 µs in the selected acoustic studies; not a matched experiment). Figure 3 shows deterioration with increasing pulse rate. Sections 2.1.2–2.1.5 describe envelope modulation, depth, off-time, onset and place effects.",
        "Alternative explanations and limitations": "Section 3 discusses the mismatch between highly synchronized electrical nerve input and central binaural cell properties, limited apical access, channel interactions, neural survival and deprivation. These are candidate explanations, not established causal mechanisms.",
        "Relevance": "Organizing review for representation; bridges cue delivery, peripheral encoding, central processing and individual variability."
      },
      "pmid": "25456088",
      "year": 2015,
      "journal": "Hear Res",
      "kind": "Review",
      "plain": "A review of how well bilateral CI users hear timing cues and why. It covers effects of pulse rate, electrode place, envelope shape and level, then possible reasons (nerve firing too regular, no access to low-frequency places, channel crosstalk, deafness onset), and strategies that might help.",
      "card": {
        "question": "What is known about ITD perception with bilateral CIs and what limits it?",
        "who": "Review of human and animal studies",
        "finding": "ILDs are used well; ITDs are poorly conveyed by envelope-based clinical systems, with several candidate reasons."
      }
    },
    "majdak2009": {
      "id": "majdak2009",
      "label": "Majdak & Laback · 2009",
      "title": "Effects of center frequency and rate on the sensitivity to interaural delay in high-frequency click trains",
      "summary": "Varied center frequency and rate in bandpass-filtered acoustic pulse trains to investigate ongoing envelope ITD sensitivity.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/19507973/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1121/1.3120413",
      "pmid": "19507973",
      "year": 2009,
      "journal": "J Acoust Soc Am",
      "citation": "Majdak P, Laback B (2009). Effects of center frequency and rate on the sensitivity to interaural delay in high-frequency click trains. J Acoust Soc Am, 125(6), 3903-13.",
      "kind": "Human behavior",
      "plain": "Normal-hearing listeners heard high-pitched click trains at different rates and frequency regions. Timing sensitivity fell as rate rose, with a limit around 500 per second, regardless of frequency region. So the rate limit is not about the ear's filters.",
      "card": {
        "question": "Do center frequency and pulse rate interact to limit envelope ITD sensitivity?",
        "changed": [
          "center frequency (4.6, 6.5, 9.2 kHz)",
          "pulse rate 200 to 588 pps"
        ],
        "measured": [
          "ITD threshold"
        ],
        "who": "5 normal-hearing listeners",
        "finding": "Sensitivity fell with rate (limit near 500 pps) with no rate-by-frequency interaction."
      }
    },
    "vanhoesel2009": {
      "id": "vanhoesel2009",
      "label": "van Hoesel et al. · 2009",
      "title": "Interaural time-delay sensitivity in bilateral cochlear implant users: effects of pulse rate, modulation rate, and place of stimulation",
      "summary": "Direct electrical tests found rate-dependent ITD sensitivity and no significant place effect within the tested electrode locations; not evidence that place never matters.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/19513792/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1007/s10162-009-0175-x",
      "pmid": "19513792",
      "year": 2009,
      "journal": "J Assoc Res Otolaryngol",
      "citation": "van Hoesel RJ, Jones GL, Litovsky RY (2009). Interaural time-delay sensitivity in bilateral cochlear implant users: effects of pulse rate, modulation rate, and place of stimulation. J Assoc Res Otolaryngol, 10(4), 557-67.",
      "kind": "Human behavior",
      "plain": "In six good CI performers, timing sensitivity got worse as pulse rate or modulation rate went up, similarly at the base, middle and tip of the cochlea. The place of stimulation did not matter much in this group.",
      "card": {
        "question": "How do pulse rate, modulation rate and electrode place affect electric ITD sensitivity?",
        "changed": [
          "pulse rate 100 to 1000 pps",
          "modulation rate",
          "electrode place",
          "onset ramp"
        ],
        "measured": [
          "ITD discrimination threshold"
        ],
        "who": "6 bilateral CI users with good ITD sensitivity at 100 pps",
        "finding": "Sensitivity declined with rate at all places; ongoing cues helped at 100 to 300 Hz but not at 600 to 1000 Hz."
      }
    },
    "noel2013": {
      "id": "noel2013",
      "label": "Noel & Eddington · 2013",
      "title": "Sensitivity of bilateral cochlear implant users to fine-structure and envelope interaural time differences",
      "summary": "Compared pulse-timing, envelope and combined ITDs across electrical carrier and modulation rates; high carrier rates can support envelope ITD sensitivity under suitable modulation.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/23556598/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1121/1.4794372",
      "pmid": "23556598",
      "year": 2013,
      "journal": "J Acoust Soc Am",
      "citation": "Noel VA, Eddington DK (2013). Sensitivity of bilateral cochlear implant users to fine-structure and envelope interaural time differences. J Acoust Soc Am, 133(4), 2314-28.",
      "kind": "Human behavior",
      "plain": "Cat neurons could follow timing in fast pulses if the pulses were modulated, so the authors tried this in people. Five of six CI users still could not use timing in 1000-pulse trains, and envelope timing was best only around 100 Hz modulation.",
      "card": {
        "question": "Does amplitude modulation restore ITD sensitivity to high-rate pulses in humans, as it does in cat neurons?",
        "changed": [
          "where the ITD sits (carrier pulses, envelope, both)",
          "modulation frequency 4 to 100+ Hz"
        ],
        "measured": [
          "ITD threshold"
        ],
        "who": "6 bilateral CI users",
        "finding": "Little carrier ITD sensitivity at 1000 pps; envelope ITD best at 100 Hz and poor at speech-like rates."
      }
    },
    "hartmann1984": {
      "id": "hartmann1984",
      "label": "Hartmann et al. · 1984",
      "title": "Discharge patterns of cat primary auditory fibers with electrical stimulation of the cochlea",
      "summary": "Cat auditory nerve recordings show stronger phase locking to electric stimulation than acoustic stimulation at low rates; precise firing alone does not establish effective binaural coding.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/6546751/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1016/0378-5955(84)90094-7",
      "pmid": "6546751",
      "year": 1984,
      "journal": "Hear Res",
      "citation": "Hartmann R, Topp G, Klinke R (1984). Discharge patterns of cat primary auditory fibers with electrical stimulation of the cochlea. Hear Res, 13(1), 47-62.",
      "kind": "Animal physiology",
      "plain": "Early recordings from cat auditory nerve fibers under electrical stimulation. Fibers locked onto the electrical signal much more tightly than onto sound, and current spread widely along the cochlea.",
      "card": {
        "question": "How do auditory nerve fibers respond to electrical stimulation of the cochlea?",
        "changed": [
          "electric vs acoustic stimulation",
          "intact vs destroyed cochlea"
        ],
        "measured": [
          "thresholds, phase locking, latency"
        ],
        "who": "Cats; single auditory nerve fibers",
        "finding": "Phase locking to electric stimuli was much stronger than to sound; thresholds did not depend on fiber place (wide current spread)."
      }
    },
    "dynes1992": {
      "id": "dynes1992",
      "label": "Dynes & Delgutte · 1992",
      "title": "Phase-locking of auditory-nerve discharges to sinusoidal electric stimulation of the cochlea",
      "summary": "Auditory nerve responses can remain synchronized at high electrical stimulation frequencies; phase locking does not imply a spike on every cycle.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/1559909/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1016/0378-5955(92)90011-b",
      "pmid": "1559909",
      "year": 1992,
      "journal": "Hear Res",
      "citation": "Dynes SB, Delgutte B (1992). Phase-locking of auditory-nerve discharges to sinusoidal electric stimulation of the cochlea. Hear Res, 58(1), 79-90.",
      "kind": "Animal physiology",
      "plain": "Cat auditory nerve fibers kept locking onto electrical sine waves even above 1 kHz. So the nerve carries fast timing; the problem in CI users is more likely higher up in the brain.",
      "card": {
        "question": "Up to what frequency do auditory nerve fibers phase-lock to electrical sine waves?",
        "changed": [
          "stimulus frequency 0.2 to 10+ kHz"
        ],
        "measured": [
          "synchronization index"
        ],
        "who": "Cats; auditory nerve fibers",
        "finding": "Significant phase locking well above 1 kHz, falling less steeply than with sound."
      }
    },
    "carlyondeeks2013": {
      "id": "carlyondeeks2013",
      "label": "Carlyon & Deeks · 2013",
      "title": "Relationships between auditory nerve activity and temporal pitch perception in cochlear implant users",
      "summary": "Measured human ECAPs and monaural rate discrimination in the same listeners and stimuli; peripheral response information alone did not explain behavioral temporal limits.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/23716242/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1007/978-1-4614-1590-9_40",
      "pmid": "23716242",
      "year": 2013,
      "journal": "Adv Exp Med Biol",
      "citation": "Carlyon RP, Deeks JM (2013). Relationships between auditory nerve activity and temporal pitch perception in cochlear implant users. Adv Exp Med Biol, 787, 363-71.",
      "kind": "Human behavior + ECAP",
      "plain": "In the same CI users and sounds, the authors measured both pitch from pulse rate and the nerve's response (ECAP). The nerve response alone could not explain the pitch results, pointing to limits beyond the nerve.",
      "card": {
        "question": "Can auditory nerve responses (ECAPs) explain temporal pitch limits in CI users?",
        "changed": [
          "pulse rate",
          "alternating inter-pulse intervals",
          "attenuating every other pulse"
        ],
        "measured": [
          "rate discrimination, pitch",
          "ECAP per pulse"
        ],
        "who": "CI users (single electrode)",
        "finding": "Pitch was not explained by ECAP patterns; limits likely central to the nerve."
      }
    },
    "carlyondeeks2015": {
      "id": "carlyondeeks2015",
      "label": "Carlyon & Deeks · 2015",
      "title": "Combined neural and behavioural measures of temporal pitch perception in cochlear implant users",
      "summary": "Manipulating ECAP modulation with a prepulse did not improve rate discrimination; population ECAP measures are not a direct test of binaural encoding.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/26627764/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1121/1.4934275",
      "pmid": "26627764",
      "year": 2015,
      "journal": "J Acoust Soc Am",
      "citation": "Carlyon RP, Deeks JM (2015). Combined neural and behavioural measures of temporal pitch perception in cochlear implant users. J Acoust Soc Am, 138(5), 2885-905.",
      "kind": "Human behavior + ECAP",
      "plain": "Four experiments linked nerve responses and pitch from pulse patterns. Even when a 'pre-pulse' made the nerve response smoother, rate discrimination did not improve.",
      "card": {
        "question": "Does reducing nerve response modulation improve temporal pitch?",
        "changed": [
          "pulse attenuation and timing patterns",
          "pre-pulse"
        ],
        "measured": [
          "pitch, rate discrimination",
          "ECAP modulation"
        ],
        "who": "CI users (single electrode)",
        "finding": "ECAP modulation changes were too small to explain pitch; smoothing it did not improve rate discrimination."
      }
    },
    "goldsworthy2022": {
      "id": "goldsworthy2022",
      "label": "Goldsworthy · 2022",
      "title": "Computational Modeling of Synchrony in the Auditory Nerve in Response to Acoustic and Electric Stimulation",
      "summary": "Compared modeled auditory nerve synchrony and activation patterns for acoustic and electric stimulation; supplies a peripheral modeling framework, not proof of a central perceptual mechanism.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/35782089/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.3389/fncom.2022.889992",
      "pmid": "35782089",
      "year": 2022,
      "journal": "Front Comput Neurosci",
      "citation": "Goldsworthy RL (2022). Computational Modeling of Synchrony in the Auditory Nerve in Response to Acoustic and Electric Stimulation. Front Comput Neurosci, 16, 889992.",
      "kind": "Computational model",
      "plain": "A computer model compared how well the auditory nerve keeps timing with sound versus with three CI coding strategies. Standard CIS lost the timing of tones; newer strategies that include fine structure restored it in the model.",
      "card": {
        "question": "Which CI strategies give the auditory nerve synchrony comparable to acoustic hearing?",
        "changed": [
          "strategy (CIS, HDCIS, PDT)",
          "current spread"
        ],
        "measured": [
          "modeled neural synchrony"
        ],
        "who": "Computational model",
        "finding": "CIS gave no synchrony to tone frequency; HDCIS and PDT restored it."
      }
    },
    "colburn2009": {
      "id": "colburn2009",
      "label": "Colburn et al. · 2009",
      "title": "Models of brainstem responses to bilateral electrical stimulation",
      "summary": "A biophysical model of binaural brainstem neurons predicts that synchronous high-rate inputs can saturate responses and constrain ITD sensitivity; a mechanistic prediction linking periphery and central coding.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18941838/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1007/s10162-008-0141-z",
      "pmid": "18941838",
      "year": 2009,
      "journal": "J Assoc Res Otolaryngol",
      "citation": "Colburn HS, Chung Y, Zhou Y, Brughera A (2009). Models of brainstem responses to bilateral electrical stimulation. J Assoc Res Otolaryngol, 10(1), 91-110.",
      "kind": "Computational model",
      "plain": "A simple model of a binaural brainstem neuron was fed spike trains like those made by electric or acoustic input. It reproduced several things seen in real neurons, such as losing sustained responses to fast unmodulated pulses and regaining timing sensitivity when pulses are modulated.",
      "card": {
        "question": "Can a simple binaural neuron model explain observed electric ITD responses?",
        "changed": [
          "input firing rate, synchrony, modulation, latency spread",
          "synapse strength and time constant"
        ],
        "measured": [
          "model rate-ITD curves"
        ],
        "who": "Biophysical model compared with IC recordings",
        "finding": "Reproduced saturation, loss of response at high unmodulated rates, and recovery with modulation."
      }
    },
    "smith2007": {
      "id": "smith2007",
      "label": "Smith & Delgutte · 2007",
      "title": "Sensitivity to interaural time differences in the inferior colliculus with bilateral cochlear implants",
      "summary": "Inferior colliculus recordings in acutely deafened cats show central ITD tuning under controlled electrical stimulation, particularly at low rates.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/17581961/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1523/JNEUROSCI.0052-07.2007",
      "pmid": "17581961",
      "year": 2007,
      "journal": "J Neurosci",
      "citation": "Smith ZM, Delgutte B (2007). Sensitivity to interaural time differences in the inferior colliculus with bilateral cochlear implants. J Neurosci, 27(25), 6740-50.",
      "kind": "Animal physiology",
      "plain": "The first animal model of bilateral CIs for timing: in cats deafened just before testing, most midbrain neurons were sharply tuned to electrical timing differences, but mainly at low pulse rates. This suggests the brain can use electric timing if it had normal hearing before.",
      "card": {
        "question": "Are inferior colliculus neurons sensitive to electric ITDs with bilateral CIs?",
        "changed": [
          "ITD",
          "pulse rate",
          "stimulus level"
        ],
        "measured": [
          "neural ITD tuning"
        ],
        "who": "Acutely deafened cats; inferior colliculus",
        "finding": "Most neurons were ITD-sensitive, as sharply as with sound; best below 100 pps; tuning depended strongly on level."
      }
    },
    "smith2008": {
      "id": "smith2008",
      "label": "Smith & Delgutte · 2008",
      "title": "Sensitivity of inferior colliculus neurons to interaural time differences in the envelope versus the fine structure with bilateral cochlear implants",
      "summary": "Investigated central responses to timing in modulated electrical stimulation and the influence of temporal stimulus representation.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18287556/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1152/jn.00751.2007",
      "pmid": "18287556",
      "year": 2008,
      "journal": "J Neurophysiol",
      "citation": "Smith ZM, Delgutte B (2008). Sensitivity of inferior colliculus neurons to interaural time differences in the envelope versus the fine structure with bilateral cochlear implants. J Neurophysiol, 99(5), 2390-407.",
      "kind": "Animal physiology",
      "plain": "Midbrain neurons were tested with timing in the envelope or in the pulses of modulated pulse trains. Many used both, and the best timing sensitivity was in the pulses of a 1000 pulse-per-second train, but it vanished at 5000.",
      "card": {
        "question": "Do IC neurons code ITD better in the envelope or in the pulse timing of modulated pulse trains?",
        "changed": [
          "ITD location (envelope vs fine structure)",
          "carrier rate (1000 vs 5000 pps)",
          "modulation frequency"
        ],
        "measured": [
          "neural ITD sensitivity"
        ],
        "who": "Acutely deafened cats; inferior colliculus",
        "finding": "Best ITD coding in fine structure at 1000 pps; none at 5000 pps; envelope ITD similar to normal hearing."
      }
    },
    "vollmer2018": {
      "id": "vollmer2018",
      "label": "Vollmer · 2018",
      "title": "Neural Processing of Acoustic and Electric Interaural Time Differences in Normal-Hearing Gerbils",
      "summary": "Recorded single neurons in the dorsal nucleus of the lateral lemniscus and inferior colliculus under both stimulation modes; broadly similar population coding does not require identical single-neuron tuning.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/29959238/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1523/JNEUROSCI.3328-17.2018",
      "pmid": "29959238",
      "year": 2018,
      "journal": "J Neurosci",
      "citation": "Vollmer M (2018). Neural Processing of Acoustic and Electric Interaural Time Differences in Normal-Hearing Gerbils. J Neurosci, 38(31), 6949-6966.",
      "kind": "Animal physiology",
      "plain": "In hearing gerbils, the same neurons were tested with sound and with electrical pulses. Across the population, coding of timing was similar for both, which suggests poor timing in CI users comes from deafness changing the brain, not from electric input being processed differently.",
      "card": {
        "question": "In a normally developed brain, are electric and acoustic ITDs coded the same way?",
        "changed": [
          "stimulation mode (electric vs acoustic)",
          "acoustic stimulus type"
        ],
        "measured": [
          "ITD tuning metrics, neural discrimination thresholds"
        ],
        "who": "Normal-hearing gerbils; DNLL and IC neurons",
        "finding": "Population coding was similar for electric and acoustic ITDs, though single-neuron metrics did not correlate."
      }
    },
    "chung2016": {
      "id": "chung2016",
      "label": "Chung et al. · 2016",
      "title": "Neural Coding of Interaural Time Differences with Bilateral Cochlear Implants in Unanesthetized Rabbits",
      "summary": "Investigated rate dependence of central ITD sensitivity in unanesthetized rabbits.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/27194332/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1523/JNEUROSCI.3795-15.2016",
      "pmid": "27194332",
      "year": 2016,
      "journal": "J Neurosci",
      "citation": "Chung Y, Hancock KE, Delgutte B (2016). Neural Coding of Interaural Time Differences with Bilateral Cochlear Implants in Unanesthetized Rabbits. J Neurosci, 36(20), 5520-31.",
      "kind": "Animal physiology",
      "plain": "Recordings in awake rabbits showed most midbrain neurons were timing-sensitive, best around 80 to 160 pulses per second and worse at higher rates. Neural thresholds matched human CI users' thresholds across rates.",
      "card": {
        "question": "How does neural ITD sensitivity depend on pulse rate in an unanesthetized animal?",
        "changed": [
          "pulse rate"
        ],
        "measured": [
          "ITD sensitivity, neural JNDs"
        ],
        "who": "Unanesthetized adult-deafened rabbits; inferior colliculus",
        "finding": "About 73% of neurons ITD-sensitive; sensitivity fell with rate; neural JNDs matched human CI JNDs."
      }
    },
    "hancock2010": {
      "id": "hancock2010",
      "label": "Hancock et al. · 2010",
      "title": "Neural coding of interaural time differences with bilateral cochlear implants: effects of congenital deafness",
      "summary": "Compared congenitally and acutely deafened implanted cats; congenital deafness reduced neural ITD sensitivity.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/20962228/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1523/JNEUROSCI.3213-10.2010",
      "pmid": "20962228",
      "year": 2010,
      "journal": "J Neurosci",
      "citation": "Hancock KE, Noel V, Ryugo DK, Delgutte B (2010). Neural coding of interaural time differences with bilateral cochlear implants: effects of congenital deafness. J Neurosci, 30(42), 14068-79.",
      "kind": "Animal physiology",
      "plain": "Cats deaf from birth had half as many timing-sensitive midbrain neurons as cats deafened just before testing, and their tuning was broader. Lack of hearing experience degrades the brain's timing code.",
      "card": {
        "question": "Does congenital deafness degrade neural ITD coding with bilateral CIs?",
        "changed": [
          "congenitally deaf vs acutely deafened"
        ],
        "measured": [
          "share of ITD-sensitive neurons, tuning width, best ITD"
        ],
        "who": "Cats; inferior colliculus",
        "finding": "Half as many ITD-sensitive neurons and broader tuning in congenitally deaf cats."
      }
    },
    "chung2019": {
      "id": "chung2019",
      "label": "Chung et al. · 2019",
      "title": "Neural ITD Sensitivity and Temporal Coding with Cochlear Implants in an Animal Model of Early-Onset Deafness",
      "summary": "Compared neural ITD sensitivity in rabbits with differing hearing histories; neonatal deafening impaired sensitivity under tested conditions.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/30623319/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1007/s10162-018-00708-w",
      "pmid": "30623319",
      "year": 2019,
      "journal": "J Assoc Res Otolaryngol",
      "citation": "Chung Y, Buechel BD, Sunwoo W, Wagner JD, Delgutte B (2019). Neural ITD Sensitivity and Temporal Coding with Cochlear Implants in an Animal Model of Early-Onset Deafness. J Assoc Res Otolaryngol, 20(1), 37-56.",
      "kind": "Animal physiology",
      "plain": "Rabbits deafened at birth were compared with rabbits deafened as adults. Early-deaf rabbits had fewer timing-sensitive neurons and worse neural thresholds, especially at high pulse rates.",
      "card": {
        "question": "How does early-onset deafness affect neural temporal coding and ITD sensitivity?",
        "changed": [
          "neonatal vs adult deafening",
          "pulse rate"
        ],
        "measured": [
          "sustained responses, synchrony, ITD sensitivity, neural thresholds"
        ],
        "who": "Unanesthetized rabbits; inferior colliculus",
        "finding": "Fewer synchronized and ITD-sensitive neurons and poorer neural thresholds in early-deaf rabbits."
      }
    },
    "buck2021": {
      "id": "buck2021",
      "label": "Buck et al. · 2021",
      "title": "Sensitivity to interaural time differences in the inferior colliculus of cochlear implanted rats with or without hearing experience",
      "summary": "Central recordings in implanted rats motivate retained neural capacity following early deprivation; sampling ITD range and resolution matters.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/34315027/",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "doi": "10.1016/j.heares.2021.108305",
      "pmid": "34315027",
      "year": 2021,
      "journal": "Hear Res",
      "citation": "Buck AN, Rosskothen-Kuhl N, Schnupp JW (2021). Sensitivity to interaural time differences in the inferior colliculus of cochlear implanted rats with or without hearing experience. Hear Res, 408, 108305.",
      "kind": "Animal physiology",
      "plain": "In rats, early deafness did not reduce the share of timing-sensitive midbrain neurons (about 85% in both groups), though the shape of their tuning differed. Much timing sensitivity seems to be built in.",
      "card": {
        "question": "Does early deafness reduce neural ITD sensitivity in implanted rats?",
        "changed": [
          "neonatally deaf vs hearing-experienced"
        ],
        "measured": [
          "share of ITD-sensitive units, tuning shape, mutual information"
        ],
        "who": "Rats implanted bilaterally around postnatal day 64 to 77; inferior colliculus",
        "finding": "Similar share of ITD-sensitive units (85% vs 83%) and tuning strength; tuning shape differed."
      }
    },
    "schnupp2025": {
      "id": "schnupp2025",
      "label": "Schnupp et al. · 2025",
      "title": "Pulse timing dominates binaural hearing with cochlear implants",
      "summary": "Early-deafened rats implanted in adulthood showed much greater behavioral sensitivity to pulse-timing than envelope ITDs at tested rates; evidence of retained capacity despite deprivation, not established human generalization.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/40244669/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1073/pnas.2416697122",
      "pmid": "40244669",
      "year": 2025,
      "journal": "Proc Natl Acad Sci U S A",
      "citation": "Schnupp JWH, Buchholz S, Buck AN, Budig H, Khurana L, Rosskothen-Kuhl N (2025). Pulse timing dominates binaural hearing with cochlear implants. Proc Natl Acad Sci U S A, 122(16), e2416697122.",
      "kind": "Animal behavior",
      "plain": "Early-deaf implanted rats could detect pulse-timing differences as small as 80 microseconds, but were many times worse with envelope timing, which is what clinical processors send. The way clinical CIs encode timing may be the problem.",
      "card": {
        "question": "Is the early-deaf auditory system more sensitive to pulse-timing ITDs or envelope ITDs?",
        "changed": [
          "ITD carried in pulse timing vs envelope"
        ],
        "measured": [
          "behavioral ITD thresholds"
        ],
        "who": "Early-deafened rats implanted in adulthood",
        "finding": "Pulse-timing ITDs down to about 80 microseconds; envelope ITDs many times worse."
      }
    },
    "fang2026": {
      "id": "fang2026",
      "label": "Fang et al. · 2026",
      "title": "Neurophysiological sensitivity to envelope and pulse timing interaural time differences in cochlear implanted rats with different hearing experiences",
      "summary": "Inferior colliculus recordings in implanted rats showed stronger sensitivity to pulse-timing ITDs than envelope ITDs across the tested cohorts and conditions.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/42020190/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1113/JP290143",
      "pmid": "42020190",
      "year": 2026,
      "journal": "J Physiol",
      "citation": "Fang S, Fleiner T, Peng F, Buchholz S, Zeeshan M, Rosskothen-Kuhl N, et al. (2026). Neurophysiological sensitivity to envelope and pulse timing interaural time differences in cochlear implanted rats with different hearing experiences. J Physiol, 604(10), 3875-3894.",
      "kind": "Animal physiology",
      "plain": "Midbrain recordings backed up the behavior: neurons were far more sensitive to pulse timing than to envelope timing, at both 900 and 4500 pulses per second, at all tested modulation rates, and whatever the rats' hearing history.",
      "card": {
        "question": "Do midbrain neurons favor pulse-timing over envelope ITDs?",
        "changed": [
          "ITD type",
          "pulse rate (900, 4500 pps)",
          "modulation rate (5, 20, 100 Hz)",
          "hearing experience"
        ],
        "measured": [
          "neural ITD sensitivity"
        ],
        "who": "Implanted rats; inferior colliculus",
        "finding": "Far greater sensitivity to pulse-timing ITDs regardless of rate or hearing experience."
      }
    },
    "ihlefeld2015": {
      "id": "ihlefeld2015",
      "label": "Ihlefeld et al. · 2015",
      "title": "Limitations on Monaural and Binaural Temporal Processing in Bilateral Cochlear Implant Listeners",
      "summary": "Behavioral associations between monaural rate discrimination and binaural ITD sensitivity motivate a partly shared temporal limitation, but do not localize it.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/26105749/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1007/s10162-015-0527-7",
      "pmid": "26105749",
      "year": 2015,
      "journal": "J Assoc Res Otolaryngol",
      "citation": "Ihlefeld A, Carlyon RP, Kan A, Churchill TH, Litovsky RY (2015). Limitations on Monaural and Binaural Temporal Processing in Bilateral Cochlear Implant Listeners. J Assoc Res Otolaryngol, 16(5), 641-52.",
      "kind": "Human behavior",
      "plain": "On the same electrodes, people who were worse at telling pulse rates apart in one ear were also worse at timing differences between ears. One shared limit may affect both.",
      "card": {
        "question": "Do monaural rate discrimination and binaural ITD discrimination share a common limit?",
        "changed": [
          "pulse rate 100 to 500 pps",
          "electrode place"
        ],
        "measured": [
          "rate discrimination d'",
          "ITD discrimination d'"
        ],
        "who": "Bilateral CI users",
        "finding": "Both declined with rate, and ITD scores correlated with the poorer ear's rate scores."
      }
    },
    "peng2026": {
      "id": "peng2026",
      "label": "Peng et al. · 2026",
      "title": "Binaural sensitivity and processing of envelope-based interaural difference cues by bilateral cochlear implant users with perilingual and postlingual onset of deafness",
      "summary": "Combined envelope ITD/ILD discrimination and concurrent gaze tracking in CI users with differing hearing histories.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/42007672/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1121/10.0043466",
      "pmid": "42007672",
      "year": 2026,
      "journal": "J Acoust Soc Am",
      "citation": "Peng ZE, Kan A, Litovsky RY (2026). Binaural sensitivity and processing of envelope-based interaural difference cues by bilateral cochlear implant users with perilingual and postlingual onset of deafness. J Acoust Soc Am, 159(4), 3464-3475.",
      "kind": "Human behavior + eye tracking",
      "plain": "Bilateral CI users heard sounds through their own processors while their eyes were tracked. Everyone could use loudness differences, most could use timing; those deafened earlier were worse with timing, and only the later-deafened group got faster at timing decisions.",
      "card": {
        "question": "Does onset of deafness change ITD and ILD sensitivity and decision speed in bilateral CI users?",
        "changed": [
          "cue (ITD vs ILD)",
          "cue size",
          "onset group (perilingual vs postlingual)"
        ],
        "measured": [
          "discrimination",
          "gaze-based decision time"
        ],
        "who": "Bilateral CI users, perilingual and postlingual onset",
        "finding": "All had ILD sensitivity; 67% vs 78% had ITD sensitivity; faster ITD decisions only in the postlingual group."
      }
    },
    "undurraga2016": {
      "id": "undurraga2016",
      "label": "Undurraga et al. · 2016",
      "title": "Neural Representation of Interaural Time Differences in Humans—an Objective Measure that Matches Behavioural Performance",
      "summary": "Used EEG following responses to interaural phase modulation as an objective measure of binaural sensitivity; candidate methodology for further review.",
      "source": "https://doi.org/10.1007/s10162-016-0584-6",
      "status": "Preliminary EEG reading · abstract checked",
      "verified": true,
      "doi": "10.1007/s10162-016-0584-6",
      "pmid": "27628539",
      "year": 2016,
      "journal": "J Assoc Res Otolaryngol",
      "citation": "Undurraga JA, Haywood NR, Marquardt T, McAlpine D (2016). Neural Representation of Interaural Time Differences in Humans-an Objective Measure that Matches Behavioural Performance. J Assoc Res Otolaryngol, 17(6), 591-607.",
      "kind": "EEG",
      "plain": "An EEG method that tracks the brain's response when the timing difference between ears flips back and forth. The response size matched how well people heard the change, so it can serve as an objective timing measure.",
      "card": {
        "question": "Can EEG measure human ITD sensitivity at a resolution comparable to behavior?",
        "changed": [
          "interaural phase modulation depth"
        ],
        "measured": [
          "IPM following response",
          "behavioral discrimination"
        ],
        "who": "Normal-hearing adults",
        "finding": "Response peaked for mid-sized phase changes and correlated with behavior."
      }
    },
    "hu2024": {
      "id": "hu2024",
      "label": "Hu et al. · 2024",
      "title": "Rate dependent neural responses of interaural-time-difference cues in fine-structure and envelope",
      "summary": "In typical-hearing listeners, acoustic change complex responses to envelope ITD changes were smaller or absent compared with fine-structure ITD changes; method and stimulus controls warrant detailed review.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/38680894/",
      "status": "Preliminary EEG reading · abstract checked",
      "verified": true,
      "doi": "10.7717/peerj.17104",
      "pmid": "38680894",
      "year": 2024,
      "journal": "PeerJ",
      "citation": "Hu H, Ewert SD, Kollmeier B, Vickers D (2024). Rate dependent neural responses of interaural-time-difference cues in fine-structure and envelope. PeerJ, 12, e17104.",
      "kind": "EEG",
      "plain": "A first step toward clinical EEG tests of timing cues for CI users, tested in normal hearing. Brain responses to changes in fine-structure timing were clear; responses to envelope timing changes were small or absent.",
      "card": {
        "question": "Which EEG measures track fine-structure and envelope ITD changes, and how does rate matter?",
        "changed": [
          "ITD type (fine structure vs envelope)",
          "stimulus (SAM tones vs filtered clicks)",
          "carrier and modulation rate"
        ],
        "measured": [
          "ACC, onset/offset CAEPs, ASSRs"
        ],
        "who": "Normal-hearing adults",
        "finding": "ACCs to envelope ITD changes were much smaller or absent compared with fine-structure ITD changes."
      }
    },
    "vollmer2011": {
      "id": "vollmer2011",
      "label": "Vollmer & Beitel · 2011",
      "summary": "Behavioral training, not passive stimulation alone, restored cortical temporal processing in long-deaf implanted cats.",
      "title": "Behavioral training restores temporal processing in auditory cortex of long-deaf cats",
      "doi": "10.1152/jn.00565.2011",
      "pmid": "21849605",
      "year": 2011,
      "journal": "J Neurophysiol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/21849605/",
      "citation": "Vollmer M, Beitel RE (2011). Behavioral training restores temporal processing in auditory cortex of long-deaf cats. J Neurophysiol, 106(5), 2423-36.",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "kind": "Animal physiology",
      "plain": "Cats deaf for over three years got implants. Just switching the implant on helped a little, but adding behavioral training brought the timing precision of cortex neurons back to normal. Learning, not just sound, reshaped timing in the cortex.",
      "card": {
        "question": "Can behavioral training restore cortical temporal processing after long-term deafness?",
        "changed": [
          "no stimulation vs passive stimulation vs stimulation plus training"
        ],
        "measured": [
          "cortical following rate, latency, spike-timing precision"
        ],
        "who": "Neonatally deafened cats implanted after more than 3 years of deafness; auditory cortex",
        "finding": "Passive stimulation helped little; training restored most temporal measures to normal."
      }
    },
    "vollmer2017": {
      "id": "vollmer2017",
      "label": "Vollmer et al. · 2017",
      "summary": "In the midbrain, passive stimulation restored temporal processing while training added little, unlike cortex.",
      "title": "Passive stimulation and behavioral training differentially transform temporal processing in the inferior colliculus and primary auditory cortex",
      "doi": "10.1152/jn.00392.2016",
      "pmid": "27733594",
      "year": 2017,
      "journal": "J Neurophysiol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/27733594/",
      "citation": "Vollmer M, Beitel RE, Schreiner CE, Leake PA (2017). Passive stimulation and behavioral training differentially transform temporal processing in the inferior colliculus and primary auditory cortex. J Neurophysiol, 117(1), 47-64.",
      "status": "PubMed record and abstract checked",
      "verified": true,
      "kind": "Animal physiology",
      "plain": "A follow-up looking one level lower, in the midbrain. Here passive stimulation fixed timing, but training added nothing, the opposite of cortex. Different brain levels change in different ways.",
      "card": {
        "question": "Do passive stimulation and training change temporal processing in the midbrain the same way as in cortex?",
        "changed": [
          "passive stimulation vs plus training",
          "short vs long deafness"
        ],
        "measured": [
          "inferior colliculus repetition-rate coding, latency, precision"
        ],
        "who": "Neonatally deafened cats",
        "finding": "Passive stimulation remediated midbrain timing; training had little extra effect there, unlike in cortex."
      }
    },
    "seeber2008": {
      "id": "seeber2008",
      "label": "Seeber & Fastl · 2008",
      "summary": "Two excellent bilateral CI localizers relied almost entirely on ILDs; envelope ITDs contributed little.",
      "status": "PubMed record and abstract checked",
      "title": "Localization cues with bilateral cochlear implants",
      "doi": "10.1121/1.2821965",
      "pmid": "18247905",
      "year": 2008,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18247905/",
      "citation": "Seeber BU, Fastl H (2008). Localization cues with bilateral cochlear implants. J Acoust Soc Am, 123(2), 1030-42.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Two bilateral CI users who localized very well were tested with sounds and virtual cues that pulled ITD and ILD apart. Their localization followed the loudness difference, not the timing difference.",
      "card": {
        "question": "Which cues do good bilateral CI localizers actually use?",
        "changed": [
          "sound spectrum and envelope",
          "head shadow removed",
          "ITD vs ILD offsets in virtual space"
        ],
        "measured": [
          "free-field and virtual localization"
        ],
        "who": "2 bilateral CI users with outstanding localization",
        "finding": "Localization was dominated by ILDs; envelope ITDs contributed little."
      },
      "strand": "ILD cues and compression",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "grantham2008": {
      "id": "grantham2008",
      "label": "Grantham et al. · 2008",
      "summary": "Through clinical processors, ITD thresholds were poor while ILD thresholds were good and predicted localization; compression raised ILD thresholds.",
      "status": "PubMed record and abstract checked",
      "title": "Interaural time and level difference thresholds for acoustically presented signals in post-lingually deafened adults fitted with bilateral cochlear implants using CIS+ processing",
      "doi": "10.1097/AUD.0b013e31815d636f",
      "pmid": "18091105",
      "year": 2008,
      "journal": "Ear Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18091105/",
      "citation": "Grantham DW, Ashmead DH, Ricketts TA, Haynes DS, Labadie RF (2008). Interaural time and level difference thresholds for acoustically presented signals in post-lingually deafened adults fitted with bilateral cochlear implants using CIS+ processing. Ear Hear, 29(1), 33-44.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Eleven bilateral CI users heard sounds through their own processors. Timing thresholds were very poor (best about 400 microseconds), while loudness thresholds were good and matched localization skill. Turning compression off made loudness cues easier.",
      "card": {
        "question": "How well can bilateral CI users detect ITDs and ILDs through their own processors, and which predicts localization?",
        "changed": [
          "cue (ITD vs ILD)",
          "compression on vs off"
        ],
        "measured": [
          "ITD and ILD thresholds",
          "localization error"
        ],
        "who": "11 postlingually deafened adults with MED-EL CIS+ processors",
        "finding": "ITD thresholds 400 microseconds or worse; ILD thresholds 3.8 dB (1.9 dB without compression) and correlated with localization (r = 0.87)."
      },
      "strand": "ILD cues and compression",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "aronoff2010": {
      "id": "aronoff2010",
      "label": "Aronoff et al. · 2010",
      "summary": "Directly manipulating ITD and ILD in virtual sounds showed strong reliance on ILDs, with some users also using ITDs.",
      "status": "PubMed record and abstract checked",
      "title": "The use of interaural time and level difference cues by bilateral cochlear implant users",
      "doi": "10.1121/1.3298451",
      "pmid": "20329812",
      "year": 2010,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/20329812/",
      "citation": "Aronoff JM, Yoon YS, Freed DJ, Vermiglio AJ, Pal I, Soli SD (2010). The use of interaural time and level difference cues by bilateral cochlear implant users. J Acoust Soc Am, 127(3), EL87-92.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Using virtual sounds, the authors changed timing and loudness cues separately to see which ones bilateral CI users follow. Most relied on loudness, but some also used timing, and the two cues interacted.",
      "card": {
        "question": "How much do bilateral CI users rely on ITD vs ILD when localizing?",
        "changed": [
          "ITD and ILD independently (HRTF-based)"
        ],
        "measured": [
          "localization"
        ],
        "who": "Bilateral CI users",
        "finding": "Strong reliance on ILDs; some users also used ITDs."
      },
      "strand": "ILD cues and compression",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "wiggins2011": {
      "id": "wiggins2011",
      "label": "Wiggins & Seeber · 2011",
      "summary": "Fast compression acting independently at each ear shifted and split the perceived position of high-frequency sounds.",
      "status": "PubMed record and abstract checked",
      "title": "Dynamic-range compression affects the lateral position of sounds",
      "doi": "10.1121/1.3652887",
      "pmid": "22225049",
      "year": 2011,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/22225049/",
      "citation": "Wiggins IM, Seeber BU (2011). Dynamic-range compression affects the lateral position of sounds. J Acoust Soc Am, 130(6), 3939-53.",
      "verified": true,
      "kind": "Human behavior (CI-relevant processing)",
      "plain": "Compression that works separately in each ear (as in hearing aids or CIs) can change loudness differences between ears. In normal-hearing listeners it pulled sounds toward the middle or made them seem to move or split.",
      "card": {
        "question": "Does independent compression at each ear change where sounds are heard?",
        "changed": [
          "compression on/off",
          "onset shape",
          "low-frequency cues available"
        ],
        "measured": [
          "perceived lateral position, image moving or split"
        ],
        "who": "Normal-hearing listeners with virtual sounds simulating bilateral device compression",
        "finding": "Fast compression shifted images toward center and increased moving or split images by up to 57 points."
      },
      "strand": "ILD cues and compression",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "archerboyd2019": {
      "id": "archerboyd2019",
      "label": "Archer-Boyd & Carlyon · 2019",
      "summary": "Unlinked automatic gain control in two CI processors greatly reduced ILDs and distorted them during head movement.",
      "status": "PubMed record and abstract checked",
      "title": "Simulations of the effect of unlinked cochlear-implant automatic gain control and head movement on interaural level differences",
      "doi": "10.1121/1.5093623",
      "pmid": "31067937",
      "year": 2019,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/31067937/",
      "citation": "Archer-Boyd AW, Carlyon RP (2019). Simulations of the effect of unlinked cochlear-implant automatic gain control and head movement on interaural level differences. J Acoust Soc Am, 145(3), 1389.",
      "verified": true,
      "kind": "Simulation",
      "plain": "A simulation of two CI processors, each with its own automatic volume control, while the head turns. The volume controls shrank loudness differences and distorted them during and after head movements.",
      "card": {
        "question": "How do unlinked AGCs and head movement change the ILDs bilateral CI users receive?",
        "changed": [
          "head movement extent and speed",
          "source position"
        ],
        "measured": [
          "simulated output ILDs"
        ],
        "who": "Simulation of bilateral CI processors",
        "finding": "Static ILDs were greatly reduced; dynamic ILDs were distorted and even flipped sign across frequency."
      },
      "strand": "ILD cues and compression",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "dennison2026": {
      "id": "dennison2026",
      "label": "Dennison et al. · 2026",
      "summary": "A strategy that coordinates peak-picking across ears did not improve motion tracking; synchronized hardware gave a small benefit for range of motion.",
      "status": "PubMed record and abstract checked",
      "title": "Auditory Motion Perception by Bilateral Cochlear Implant Users With a Sound Coding Strategy that Synchronizes Peak-Picking Across the Ears",
      "doi": "10.1177/23312165261465510",
      "pmid": "42422910",
      "year": 2026,
      "journal": "Trends Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/42422910/",
      "citation": "Dennison SR, Zhao LH, Kan A, Litovsky RY (2026). Auditory Motion Perception by Bilateral Cochlear Implant Users With a Sound Coding Strategy that Synchronizes Peak-Picking Across the Ears. Trends Hear, 30, 23312165261465510.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "A follow-up to the synchronized-processor work: the two processors now chose the same channels in both ears. This did not help people follow a moving sound, though synchronized hardware gave a small gain for judging how far it moved.",
      "card": {
        "question": "Does coordinating peak-picking across ears improve auditory motion perception?",
        "changed": [
          "bilateral peak-picking vs commercial processors",
          "synchronized hardware"
        ],
        "measured": [
          "motion direction and range tracking"
        ],
        "who": "9 bilateral CI users (CCi-MOBILE)",
        "finding": "No effect of bilateral peak-picking; a small benefit for range of motion with synchronization."
      },
      "strand": "Delivery fixes",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "long2003": {
      "id": "long2003",
      "label": "Long et al. · 2003",
      "summary": "In one bilateral CI user, the choice of left-right electrode pair strongly affected ITD sensitivity.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural sensitivity as a function of interaural electrode position with a bilateral cochlear implant user",
      "doi": "10.1121/1.1603765",
      "pmid": "14514210",
      "year": 2003,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/14514210/",
      "citation": "Long CJ, Eddington DK, Colburn HS, Rabinowitz WM (2003). Binaural sensitivity as a function of interaural electrode position with a bilateral cochlear implant user. J Acoust Soc Am, 114(3), 1565-74.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "An early case study of one bilateral CI user showed timing sensitivity of about 300 microseconds, but only for some left-right electrode pairs. Pairs that sounded similar in pitch were more likely to work.",
      "card": {
        "question": "Does the choice of interaural electrode pair matter for binaural sensitivity?",
        "changed": [
          "interaural electrode pair",
          "ITD and ILD"
        ],
        "measured": [
          "lateralization"
        ],
        "who": "1 bilateral CI user (direct stimulation, 100 pps)",
        "finding": "5 of 14 pairs showed ITD sensitivity; pitch matching helped pick them but was not certain."
      },
      "strand": "Interaural place mismatch",
      "suggestedRoute": "representation",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "poon2009": {
      "id": "poon2009",
      "label": "Poon et al. · 2009",
      "summary": "ITD sensitivity emerged soon or after months depending on deprivation; tolerance to electrode mismatch was five times broader than normal.",
      "status": "PubMed record and abstract checked",
      "title": "Sensitivity to interaural time difference with bilateral cochlear implants: Development over time and effect of interaural electrode spacing",
      "doi": "10.1121/1.3158821",
      "pmid": "19640045",
      "year": 2009,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/19640045/",
      "citation": "Poon BB, Eddington DK, Noel V, Colburn HS (2009). Sensitivity to interaural time difference with bilateral cochlear implants: Development over time and effect of interaural electrode spacing. J Acoust Soc Am, 126(2), 806-15.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Four people were tested from the day their second implant went in. Those with less time without hearing showed timing sensitivity soon; others needed months of daily use. Timing sensitivity also tolerated large left-right electrode mismatches, a sign of broad, blurry stimulation.",
      "card": {
        "question": "How does ITD sensitivity develop after second-ear implantation, and how does electrode spacing matter?",
        "changed": [
          "time since second implant",
          "interaural electrode offset"
        ],
        "measured": [
          "ITD sensitivity"
        ],
        "who": "4 sequentially implanted adults",
        "finding": "Shorter deprivation gave earlier ITD sensitivity; mismatch half-width five times wider than in normal hearing."
      },
      "strand": "Interaural place mismatch",
      "suggestedRoute": "representation",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "kan2013": {
      "id": "kan2013",
      "label": "Kan et al. · 2013",
      "summary": "Deliberate electrode mismatch up to 3 mm still allowed lateralization but produced split or off-center images.",
      "status": "PubMed record and abstract checked",
      "title": "Effect of mismatched place-of-stimulation on binaural fusion and lateralization in bilateral cochlear-implant users",
      "doi": "10.1121/1.4820889",
      "pmid": "24116428",
      "year": 2013,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/24116428/",
      "citation": "Kan A, Stoelb C, Litovsky RY, Goupell MJ (2013). Effect of mismatched place-of-stimulation on binaural fusion and lateralization in bilateral cochlear-implant users. J Acoust Soc Am, 134(4), 2923-36.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Electrodes were deliberately mismatched between ears. People could still tell left from right with up to 3 mm mismatch, but often heard two sounds or a sound off to one side, so the spatial map was distorted.",
      "card": {
        "question": "How does interaural place mismatch affect fusion and lateralization?",
        "changed": [
          "interaural electrode mismatch"
        ],
        "measured": [
          "number and position of images (fusion)",
          "ITD/ILD lateralization"
        ],
        "who": "Postlingually deafened bilateral CI users",
        "finding": "Lateralization possible up to 3 mm mismatch, but with split or off-center images."
      },
      "strand": "Interaural place mismatch and fusion",
      "suggestedRoute": "central",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "hudietz2015": {
      "id": "hudietz2015",
      "label": "Hu & Dietz · 2015",
      "summary": "The electrode pair with the largest brainstem binaural interaction component matched the pair with best ITD sensitivity, but not the pitch-matched pair.",
      "status": "PubMed record and abstract checked",
      "title": "Comparison of Interaural Electrode Pairing Methods for Bilateral Cochlear Implants",
      "doi": "10.1177/2331216515617143",
      "pmid": "26631108",
      "year": 2015,
      "journal": "Trends Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/26631108/",
      "citation": "Hu H, Dietz M (2015). Comparison of Interaural Electrode Pairing Methods for Bilateral Cochlear Implants. Trends Hear, 19.",
      "verified": true,
      "kind": "Human behavior + evoked potentials",
      "plain": "Three ways to choose matching left-right electrodes were compared in eight people: pitch matching, best timing sensitivity, and a brainstem EEG marker (BIC). The EEG marker agreed with timing sensitivity, but pitch matching did not.",
      "card": {
        "question": "Do pitch matching, ITD sensitivity and the BIC pick the same interaural electrode pairs?",
        "changed": [
          "interaural electrode pairing"
        ],
        "measured": [
          "pitch comparison",
          "ITD sensitivity",
          "BIC amplitude (eABR)"
        ],
        "who": "8 bilateral CI users",
        "finding": "Largest BIC matched best ITD pair; pitch-matched pairs agreed less."
      },
      "strand": "Interaural place mismatch / objective markers",
      "suggestedRoute": "measurement",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "bernstein2021": {
      "id": "bernstein2021",
      "label": "Bernstein et al. · 2021",
      "summary": "In bilateral CI users, CT, ITD and pitch estimates of mismatch agreed because mismatch was small; binaural measures, not pitch, tracked CT.",
      "status": "PubMed record and abstract checked",
      "title": "Interaural Place-of-Stimulation Mismatch Estimates Using CT Scans and Binaural Perception, But Not Pitch, Are Consistent in Cochlear-Implant Users",
      "doi": "10.1523/JNEUROSCI.0359-21.2021",
      "pmid": "34725189",
      "year": 2021,
      "journal": "J Neurosci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/34725189/",
      "citation": "Bernstein JGW, Jensen KK, Stakhovskaya OA, Noble JH, Hoa M, Kim HJ, et al. (2021). Interaural Place-of-Stimulation Mismatch Estimates Using CT Scans and Binaural Perception, But Not Pitch, Are Consistent in Cochlear-Implant Users. J Neurosci, 41(49), 10161-10178.",
      "verified": true,
      "kind": "Human behavior + CT imaging",
      "plain": "CT scans, timing tests and pitch tests were used to estimate left-right electrode mismatch. In bilateral CI users mismatch was small and all three agreed. The study argues the binaural system does not adapt to mismatch, while pitch might, so CT or timing tests are better for fixing it.",
      "card": {
        "question": "Does the brain adapt to interaural place mismatch for binaural processing or for pitch?",
        "changed": [
          "interaural electrode pairing"
        ],
        "measured": [
          "ITD discrimination",
          "pitch ranking",
          "CT electrode location"
        ],
        "who": "19 bilateral CI and 23 single-sided-deaf CI adults (only the bilateral group is in this atlas's scope)",
        "finding": "Bilateral CI mismatch was small (about 26 degrees); binaural and CT estimates agreed; pitch estimates did not track CT."
      },
      "strand": "Interaural place mismatch",
      "suggestedRoute": "central",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "borjigin2026": {
      "id": "borjigin2026",
      "label": "Borjigin et al. · 2026",
      "summary": "Delivering ITDs at each listener's single best cochlear location helped tone ITD perception but not speech.",
      "status": "PubMed record and abstract checked",
      "title": "Best cochlear locations for delivering interaural timing cues in electric hearing",
      "doi": "10.1038/s43856-026-01470-4",
      "pmid": "41807665",
      "year": 2026,
      "journal": "Commun Med (Lond)",
      "source": "https://pubmed.ncbi.nlm.nih.gov/41807665/",
      "citation": "Borjigin A, Dennison SR, Thakkar T, Kan A, Litovsky RY (2026). Best cochlear locations for delivering interaural timing cues in electric hearing. Commun Med (Lond), 6(1).",
      "verified": true,
      "kind": "Human behavior",
      "plain": "A personalized strategy sent timing cues to each person's single best electrode location. It helped with a tone but not with speech, suggesting timing cues may need several good locations.",
      "card": {
        "question": "Does targeting each listener's best cochlear location improve ITD perception?",
        "changed": [
          "'Best' location strategy vs 3 controls"
        ],
        "measured": [
          "ITD-based spatial perception for tones and speech"
        ],
        "who": "14 bilateral CI users",
        "finding": "Improvement for tones but not for speech."
      },
      "strand": "Delivery fixes / place",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "long2006": {
      "id": "long2006",
      "label": "Long et al. · 2006",
      "summary": "All four CI users detected a tone in noise better when it was out of phase between the ears, using envelope information alone.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural unmasking with bilateral cochlear implants",
      "doi": "10.1007/s10162-006-0049-4",
      "pmid": "16941078",
      "year": 2006,
      "journal": "J Assoc Res Otolaryngol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/16941078/",
      "citation": "Long CJ, Carlyon RP, Litovsky RY, Downs DH (2006). Binaural unmasking with bilateral cochlear implants. J Assoc Res Otolaryngol, 7(4), 352-60.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Can two implants help hear a sound in noise the way two normal ears do? All four users detected a tone in noise better when the tone was flipped between ears, even though only the slow envelope was sent, and despite years without binaural hearing.",
      "card": {
        "question": "Can bilateral CI users get binaural unmasking from envelope-only cues?",
        "changed": [
          "signal phase between ears (in vs out of phase)"
        ],
        "measured": [
          "tone detection in noise"
        ],
        "who": "4 bilateral CI users (1000 pps, single electrode)",
        "finding": "Significantly better detection for out-of-phase signals in all four."
      },
      "strand": "Binaural unmasking",
      "suggestedRoute": "central",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "vanhoesel2003": {
      "id": "vanhoesel2003",
      "label": "van Hoesel & Tyler · 2003",
      "summary": "Bilateral use gave large localization and head-shadow benefits; true binaural unmasking was only 1 to 2 dB; ILD sensitivity was good and ITD moderate.",
      "status": "PubMed record and abstract checked",
      "title": "Speech perception, localization, and lateralization with bilateral cochlear implants",
      "doi": "10.1121/1.1539520",
      "pmid": "12656396",
      "year": 2003,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/12656396/",
      "citation": "van Hoesel RJ, Tyler RS (2003). Speech perception, localization, and lateralization with bilateral cochlear implants. J Acoust Soc Am, 113(3), 1617-30.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Five bilateral CI users localized far better with two implants than one, and heard speech in noise better mostly because one ear was shielded from the noise. True binaural gain was small. In the lab, loudness cues were detected very well and timing cues only moderately.",
      "card": {
        "question": "What localization, speech-in-noise and lateralization benefits come from bilateral CIs?",
        "changed": [
          "bilateral vs unilateral",
          "noise position",
          "ITD/ILD and pulse rate (lab)"
        ],
        "measured": [
          "localization error",
          "speech reception thresholds",
          "lateralization"
        ],
        "who": "5 bilateral CI users",
        "finding": "About 10 degree error bilaterally vs 20 to 60 unilaterally; head shadow 4 to 5 dB; unmasking 1 to 2 dB; ITD around 100 microseconds."
      },
      "strand": "Real-world outcomes",
      "suggestedRoute": "measurement",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "labackmajdak2008": {
      "id": "labackmajdak2008",
      "label": "Laback & Majdak · 2008",
      "summary": "Adding binaurally synchronized jitter to pulse timing greatly improved ITD sensitivity at high pulse rates.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural jitter improves interaural time-difference sensitivity of cochlear implantees at high pulse rates",
      "doi": "10.1073/pnas.0709199105",
      "pmid": "18182489",
      "year": 2008,
      "journal": "Proc Natl Acad Sci U S A",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18182489/",
      "citation": "Laback B, Majdak P (2008). Binaural jitter improves interaural time-difference sensitivity of cochlear implantees at high pulse rates. Proc Natl Acad Sci U S A, 105(2), 814-7.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "At high pulse rates, timing cues fade, possibly because the system adapts to perfectly regular pulses. Adding small random wobble (jitter) to the timing, identically in both ears, brought timing sensitivity back.",
      "card": {
        "question": "Can jittered pulse timing overcome the high-rate ITD limit?",
        "changed": [
          "periodic vs jittered pulse timing",
          "pulse rate"
        ],
        "measured": [
          "ITD sensitivity"
        ],
        "who": "Bilateral CI users",
        "finding": "Large ITD sensitivity improvements at high rates with jitter."
      },
      "strand": "High-rate fixes",
      "suggestedRoute": "representation",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "gordon2012": {
      "id": "gordon2012",
      "label": "Gordon et al. · 2012",
      "summary": "Children's brainstems integrate input from two CIs; large place mismatch abolished the binaural difference response.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural interactions develop in the auditory brainstem of children who are deaf: effects of place and level of bilateral electrical stimulation",
      "doi": "10.1523/JNEUROSCI.5741-11.2012",
      "pmid": "22442083",
      "year": 2012,
      "journal": "J Neurosci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/22442083/",
      "citation": "Gordon KA, Salloum C, Toor GS, van Hoesel R, Papsin BC (2012). Binaural interactions develop in the auditory brainstem of children who are deaf: effects of place and level of bilateral electrical stimulation. J Neurosci, 32(12), 4212-23.",
      "verified": true,
      "kind": "Evoked potentials (children)",
      "plain": "Brainstem recordings in deaf children with two implants showed a binaural response, so the young brainstem combines both ears. Very mismatched electrodes removed this response, and making one side louder shrank it.",
      "card": {
        "question": "Does the developing brainstem integrate input from bilateral CIs?",
        "changed": [
          "electrode place mismatch",
          "level balance",
          "unilateral deprivation period"
        ],
        "measured": [
          "binaural difference (BD) of brainstem response",
          "perceived position"
        ],
        "who": "Children with bilateral CIs",
        "finding": "Binaural interaction present; large mismatch removed it; deprivation lengthened latencies."
      },
      "strand": "Children and development",
      "suggestedRoute": "central",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "easwar2017": {
      "id": "easwar2017",
      "label": "Easwar et al. · 2017",
      "summary": "Children with simultaneous bilateral CIs showed limited cortical ITD processing compared with normal-hearing peers.",
      "status": "PubMed record and abstract checked",
      "title": "Cortical Representation of Interaural Time Difference Is Impaired by Deafness in Development: Evidence from Children with Early Long-term Access to Sound through Bilateral Cochlear Implants Provided Simultaneously",
      "doi": "10.1523/JNEUROSCI.2538-16.2017",
      "pmid": "28123078",
      "year": 2017,
      "journal": "J Neurosci",
      "source": "https://pubmed.ncbi.nlm.nih.gov/28123078/",
      "citation": "Easwar V, Yamazaki H, Deighton M, Papsin B, Gordon K (2017). Cortical Representation of Interaural Time Difference Is Impaired by Deafness in Development: Evidence from Children with Early Long-term Access to Sound through Bilateral Cochlear Implants Provided Simultaneously. J Neurosci, 37(9), 2349-2361.",
      "verified": true,
      "kind": "EEG (children)",
      "plain": "Multichannel EEG in young children: normal-hearing children already showed adult-like cortical patterns for timing cues, but children with two implants from the same surgery showed little cortical response to timing differences.",
      "card": {
        "question": "Is cortical ITD processing normal in children with early simultaneous bilateral CIs?",
        "changed": [
          "ITD (0, 0.4, 1 ms)",
          "group (CI vs NH with similar time in sound)"
        ],
        "measured": [
          "cortical EEG source activity"
        ],
        "who": "Children with simultaneous bilateral CIs and NH children aged about 4 to 7",
        "finding": "Limited ITD-related cortical changes in CI children; reduced parieto-occipital activity."
      },
      "strand": "Children and development / EEG",
      "suggestedRoute": "measurement",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "kelvasa2015": {
      "id": "kelvasa2015",
      "label": "Kelvasa & Dietz · 2015",
      "summary": "A model from processor to brainstem predicted bilateral CI localization errors, mainly from the nonmonotonic ILD-angle relation.",
      "status": "PubMed record and abstract checked",
      "title": "Auditory Model-Based Sound Direction Estimation With Bilateral Cochlear Implants",
      "doi": "10.1177/2331216515616378",
      "pmid": "26631106",
      "year": 2015,
      "journal": "Trends Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/26631106/",
      "citation": "Kelvasa D, Dietz M (2015). Auditory Model-Based Sound Direction Estimation With Bilateral Cochlear Implants. Trends Hear, 19.",
      "verified": true,
      "kind": "Computational model",
      "plain": "A full computer model (clinical coding strategy, electrode-nerve interface, brainstem neurons) predicted where bilateral CI users localize sounds. Its errors matched real data and mostly came from how ILDs change with angle.",
      "card": {
        "question": "Can an auditory model predict bilateral CI localization from processor input?",
        "changed": [
          "noise and speech stimuli, virtual direction"
        ],
        "measured": [
          "predicted azimuth"
        ],
        "who": "Computational model compared with published data",
        "finding": "Error patterns matched experiments and were explained mostly by ILD behavior."
      },
      "strand": "CI binaural models",
      "suggestedRoute": "peripheral",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "kanlitovsky2015": {
      "id": "kanlitovsky2015",
      "label": "Kan & Litovsky · 2015",
      "summary": "Review of bilateral CI sensitivity to binaural cues and implications for clinical practice and binaural processors.",
      "status": "PubMed record and abstract checked",
      "title": "Binaural hearing with electrical stimulation",
      "doi": "10.1016/j.heares.2014.08.005",
      "pmid": "25193553",
      "year": 2015,
      "journal": "Hear Res",
      "source": "https://pubmed.ncbi.nlm.nih.gov/25193553/",
      "citation": "Kan A, Litovsky RY (2015). Binaural hearing with electrical stimulation. Hear Res, 322, 127-37.",
      "verified": true,
      "kind": "Review",
      "plain": "A review of what bilateral CI users can and cannot do with binaural cues, and what clinics and engineers could change. A good companion to Laback 2015 with a clinical angle.",
      "card": {
        "question": "What is known about binaural cue sensitivity with electrical stimulation, and what does it mean for clinics and strategies?",
        "who": "Review",
        "finding": "Hardware, surgery and auditory pathology all contribute; clinical practice and processors can improve."
      },
      "strand": "Reviews",
      "suggestedRoute": "delivery",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "he2012": {
      "id": "he2012",
      "label": "He et al. · 2012",
      "summary": "The brainstem binaural interaction component did not correlate with interaural pitch comparisons in 10 adults.",
      "status": "PubMed record and abstract checked",
      "title": "Preliminary results of the relationship between the binaural interaction component of the electrically evoked auditory brainstem response and interaural pitch comparisons in bilateral cochlear implant recipients",
      "doi": "10.1097/AUD.0b013e31822519ef",
      "pmid": "21730858",
      "year": 2012,
      "journal": "Ear Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/21730858/",
      "citation": "He S, Brown CJ, Abbas PJ (2012). Preliminary results of the relationship between the binaural interaction component of the electrically evoked auditory brainstem response and interaural pitch comparisons in bilateral cochlear implant recipients. Ear Hear, 33(1), 57-68.",
      "verified": true,
      "kind": "Evoked potentials",
      "plain": "Ten bilateral CI users did a pitch-matching task and a brainstem EEG test (BIC) across electrode pairs. The two did not agree.",
      "card": {
        "question": "Does the BIC of the electrically evoked ABR relate to interaural pitch matching?",
        "changed": [
          "interaural electrode pair",
          "stimulation level"
        ],
        "measured": [
          "BIC amplitude",
          "pitch comparisons"
        ],
        "who": "10 postlingually deafened adults with Nucleus bilateral CIs",
        "finding": "No significant correlation at individual or group level."
      },
      "strand": "Objective markers / EEG",
      "suggestedRoute": "measurement",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "smithdelgutte2007ep": {
      "id": "smithdelgutte2007ep",
      "label": "Smith & Delgutte · 2007 (EABR)",
      "summary": "In cats, the brainstem BIC peaked for interaural electrode pairs at matching cochlear positions.",
      "status": "PubMed record and abstract checked",
      "title": "Using evoked potentials to match interaural electrode pairs with bilateral cochlear implants",
      "doi": "10.1007/s10162-006-0069-0",
      "pmid": "17225976",
      "year": 2007,
      "journal": "J Assoc Res Otolaryngol",
      "source": "https://pubmed.ncbi.nlm.nih.gov/17225976/",
      "citation": "Smith ZM, Delgutte B (2007). Using evoked potentials to match interaural electrode pairs with bilateral cochlear implants. J Assoc Res Otolaryngol, 8(1), 134-51.",
      "verified": true,
      "kind": "Animal physiology + evoked potentials",
      "plain": "In cats with two implants, a brainstem EEG marker (BIC) was largest when the two electrodes sat at matching cochlear positions, and those pairs also gave the best-aligned midbrain activity. This could help match electrodes in children who cannot do pitch tasks.",
      "card": {
        "question": "Can evoked potentials identify matched interaural electrode pairs?",
        "changed": [
          "cochlear position of each electrode"
        ],
        "measured": [
          "BIC amplitude",
          "IC activation pattern"
        ],
        "who": "Cats with bilateral 8-electrode arrays",
        "finding": "BIC peaked at matched positions, which also gave best-aligned IC activation."
      },
      "strand": "Objective markers / EEG",
      "suggestedRoute": "measurement",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "gibbs2026": {
      "id": "gibbs2026",
      "label": "Gibbs et al. · 2026",
      "summary": "Higher comfortable levels and greater modiolar distance in the ear with the better electrode-neural interface predicted better ITD thresholds.",
      "status": "PubMed record and abstract checked",
      "title": "Predicting Interaural Time Difference Sensitivity for Bilateral Cochlear-Implant Listeners From Loudness Levels and Factors Reflective of the Electrode-to-Neural Interface",
      "doi": "10.1177/23312165261487553",
      "pmid": "42872819",
      "year": 2026,
      "journal": "Trends Hear",
      "source": "https://pubmed.ncbi.nlm.nih.gov/42872819/",
      "citation": "Gibbs BE 2nd, Cleary M, Bernstein JGW, Goupell MJ (2026). Predicting Interaural Time Difference Sensitivity for Bilateral Cochlear-Implant Listeners From Loudness Levels and Factors Reflective of the Electrode-to-Neural Interface. Trends Hear, 30, 23312165261487553.",
      "verified": true,
      "kind": "Human behavior + ECAP + CT",
      "plain": "In 11 bilateral CI users, the authors asked what about each electrode predicts timing sensitivity. Louder comfortable levels and electrodes further from the nerve, in the ear with the healthier nerve interface, went with better timing. One ear's condition matters for two-ear hearing.",
      "card": {
        "question": "Do loudness levels and electrode-neural interface factors predict ITD sensitivity?",
        "changed": [
          "(observational) electrode place along the array"
        ],
        "measured": [
          "ITD thresholds",
          "C-levels",
          "ECAP growth slopes",
          "CT modiolar distance"
        ],
        "who": "11 bilateral CI users",
        "finding": "Higher C-levels and larger modiolar distance in the better-interface ear predicted better ITD thresholds."
      },
      "strand": "Individual differences",
      "suggestedRoute": "peripheral",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    },
    "litovsky2010": {
      "id": "litovsky2010",
      "label": "Litovsky et al. · 2010",
      "summary": "Adult-onset or late-childhood deafness tended to leave some ITD sensitivity; earlier onset did not; ILD sensitivity was present in all.",
      "status": "PubMed record and abstract checked",
      "title": "Effect of age at onset of deafness on binaural sensitivity in electric hearing in humans",
      "doi": "10.1121/1.3257546",
      "pmid": "20058986",
      "year": 2010,
      "journal": "J Acoust Soc Am",
      "source": "https://pubmed.ncbi.nlm.nih.gov/20058986/",
      "citation": "Litovsky RY, Jones GL, Agrawal S, van Hoesel R (2010). Effect of age at onset of deafness on binaural sensitivity in electric hearing in humans. J Acoust Soc Am, 127(1), 400-14.",
      "verified": true,
      "kind": "Human behavior",
      "plain": "Eleven adults with two implants but different ages when they went deaf were tested. Those who lost hearing later tended to keep some timing sensitivity, those deaf early did not, and everyone could use loudness differences. Electrode place did not matter.",
      "card": {
        "question": "Does age at onset of deafness affect binaural sensitivity in bilateral CI users?",
        "changed": [
          "onset group (prelingual, childhood, adult)",
          "electrode place"
        ],
        "measured": [
          "ITD and ILD sensitivity"
        ],
        "who": "11 adults implanted bilaterally as adults (100 pps)",
        "finding": "Later onset retained some ITD sensitivity; earlier onset did not; ILD sensitivity in all; no place effect."
      },
      "strand": "Hearing history",
      "suggestedRoute": "central",
      "placement": "Added 2026-11-30; not yet placed in the framework routes"
    }
  },
  "branches": [
    {
      "id": "delivery",
      "label": "Cue delivery",
      "color": "#52758f",
      "question": "Are binaural cues accurately delivered by cochlear implants?",
      "paths": [
        {
          "label": "Clinical processing → controlled delivery",
          "papers": [
            "gray2021",
            "dennison",
            "dennison2024"
          ]
        }
      ],
      "conclusion": "Accurate delivery is necessary, but may not be sufficient.",
      "target": "representation",
      "story": [
        {
          "label": "From physical transmission to functional perception",
          "stages": [
            {
              "question": "Do independent clinical processors preserve the binaural cues present at the microphones?",
              "papers": [
                "gray2021"
              ],
              "learned": "Output measurements demonstrate that independent processing can degrade cues. This establishes a delivery problem, not the cause of every perceptual limitation.",
              "next": "Would removing interaural hardware timing discrepancies improve functional spatial hearing?"
            },
            {
              "question": "Is shared timing hardware enough?",
              "papers": [
                "dennison"
              ],
              "learned": "The within-listener comparison did not demonstrate a significant group improvement with synchronization alone. The study did not deliberately restore spatial cues in the coding strategy.",
              "next": "What if we explicitly encode timing information rather than merely synchronize hardware?"
            },
            {
              "question": "Can a synchronized processor explicitly deliver ITDs while preserving speech coding?",
              "papers": [
                "dennison2024"
              ],
              "learned": "Mixed-rate coding is technically feasible, but the tested strategy did not outperform its control on the reported tasks.",
              "next": "Even when timing information is made available, what makes its representation useful to a listener?"
            }
          ]
        }
      ]
    },
    {
      "id": "representation",
      "label": "Stimulus representation",
      "color": "#287c73",
      "question": "How does temporal representation influence perceptual effectiveness?",
      "paths": [
        {
          "label": "Within-representation optimization",
          "papers": [
            "bernstein2002",
            "laback2007",
            "majdak2009",
            "vanhoesel2009",
            "laback2011"
          ]
        },
        {
          "label": "Between-representation comparison",
          "papers": [
            "noel2013",
            "anderson2019",
            "schnupp2025"
          ],
          "note": "Schnupp primarily informs retained capacity in central processing; here it connects stimulus form to sensitivity."
        }
      ],
      "conclusion": "Both the temporal form of binaural cues and the properties within that form influence perceptual sensitivity.",
      "target": "study1",
      "story": [
        {
          "label": "A · Which stimulus properties make timing cues effective?",
          "stages": [
            {
              "question": "Can envelope shape improve high-frequency ITD sensitivity?",
              "papers": [
                "bernstein2002"
              ],
              "learned": "Transposed envelopes show that a physical delay alone does not determine sensitivity.",
              "next": "Which rates and timing landmarks make envelope or pulse timing useful?"
            },
            {
              "question": "How do pulse rate, modulation rate and cochlear place constrain ITD sensitivity?",
              "papers": [
                "laback2007",
                "majdak2009",
                "vanhoesel2009"
              ],
              "learned": "Rate and place must be distinguished from the representation itself. Electrical results do not show a systematic place effect over every tested location; acoustic filtering imposes different constraints.",
              "next": "Can envelope properties be varied separately?"
            },
            {
              "question": "Which envelope properties account for sensitivity changes?",
              "papers": [
                "laback2011",
                "laback2015"
              ],
              "learned": "Off-time, attack slope, peak level, modulation rate and onset cues all deserve separate consideration. At very high carrier rates, envelope sampling can support useful envelope timing.",
              "next": "How do timing forms compare when cue delivery is controlled?"
            }
          ]
        },
        {
          "label": "B · How effective are different forms of binaural information?",
          "stages": [
            {
              "question": "How do pulse-timing and envelope ITDs compare?",
              "papers": [
                "noel2013",
                "schnupp2025"
              ],
              "learned": "Representation and stimulation rate interact; animal pulse-timing sensitivity must not be generalized directly to humans.",
              "next": "Do temporal manipulations affect both timing and level cues in the same way?"
            },
            {
              "question": "How do rate and hearing mode affect ITD and ILD lateralization?",
              "papers": [
                "anderson2019"
              ],
              "learned": "Cue-specific behavioral patterns provide useful targets for auditory models. A model fit does not prove that one anatomical site causes the behavior.",
              "next": "How do different stimulus representations generate neural activity, and how do these patterns affect sensitivity and decisions?"
            }
          ]
        }
      ],
      "intro": "laback2015"
    },
    {
      "id": "peripheral",
      "label": "Peripheral encoding",
      "color": "#4e8295",
      "question": "How faithfully and in what form does the auditory nerve encode the delivered stimulus?",
      "intro": "laback2015",
      "paths": [
        {
          "label": "Timing precision and population activation",
          "papers": [
            "hartmann1984",
            "dynes1992",
            "goldsworthy2022"
          ]
        },
        {
          "label": "Neural information versus temporal perception",
          "papers": [
            "carlyondeeks2013",
            "carlyondeeks2015",
            "kipping2022",
            "colburn2009"
          ]
        }
      ],
      "conclusion": "Precise auditory nerve timing is not equivalent to a usable binaural population representation; peripheral and central constraints may interact.",
      "target": "central",
      "story": [
        {
          "label": "A · What does electrical stimulation produce at the auditory nerve?",
          "stages": [
            {
              "question": "Can the nerve follow electrical stimulation with precise timing?",
              "papers": [
                "hartmann1984",
                "dynes1992"
              ],
              "learned": "Strong phase locking is possible, but refractoriness, adaptation, recruitment and across-fiber synchrony can change the population pattern.",
              "next": "Does peripheral precision suffice for behavioral temporal acuity?"
            },
            {
              "question": "Can peripheral responses explain human temporal discrimination limits?",
              "papers": [
                "carlyondeeks2013",
                "carlyondeeks2015"
              ],
              "learned": "Monaural ECAP and pitch studies suggest peripheral population responses alone are insufficient to explain performance. They do not directly test binaural ITD coding.",
              "next": "Can acoustic and electric population responses be modeled and compared?"
            },
            {
              "question": "How do acoustic and electrical stimuli differ in neural activation?",
              "papers": [
                "goldsworthy2022",
                "kipping2022"
              ],
              "learned": "Computational models can quantify predicted synchrony, response timing, recruitment and temporal patterns. Predictions require validation and a single-fiber model does not itself establish binaural sensitivity.",
              "next": "Can central binaural neurons effectively process these patterns?"
            }
          ]
        },
        {
          "label": "B · Interface with central processing",
          "stages": [
            {
              "question": "Can precise but unusually synchronous inputs impair central encoding?",
              "papers": [
                "colburn2009"
              ],
              "learned": "A brainstem model predicts saturation under some high-rate synchronous input conditions. This is a peripheral–central interface hypothesis.",
              "next": "Which aspects of these mechanisms are supported by physiological recordings?"
            }
          ]
        }
      ]
    },
    {
      "id": "central",
      "label": "Central processing",
      "color": "#9c7450",
      "question": "Can central auditory circuits encode and use the available binaural information?",
      "intro": "carlyon2025",
      "paths": [
        {
          "label": "Central neural encoding",
          "papers": [
            "colburn2009",
            "smith2007",
            "smith2008",
            "chung2016",
            "vollmer2018"
          ]
        },
        {
          "label": "Hearing history: deprivation-related limitations",
          "papers": [
            "kapfer2002",
            "litovsky2012",
            "hancock2010",
            "hancock2013",
            "chung2019"
          ]
        },
        {
          "label": "Hearing history: retained capacity and plasticity",
          "papers": [
            "rosskothen2021",
            "buck2021",
            "sunwoo2021",
            "buck2023",
            "schnupp2025",
            "fang2026"
          ]
        },
        {
          "label": "Perceptual utilization and individual variability",
          "papers": [
            "ehlers2017",
            "thakkar2020",
            "cleary2022",
            "ihlefeld2015",
            "carlyon2025",
            "vollmer2011",
            "vollmer2017"
          ]
        }
      ],
      "conclusion": "Impaired central encoding, reduced perceptual utilization and their interaction remain competing or complementary human hypotheses.",
      "target": "study3",
      "story": [
        {
          "label": "A · Can central neurons encode electrical ITDs?",
          "stages": [
            {
              "question": "Are electrical ITDs represented by binaural central neurons?",
              "papers": [
                "colburn2009",
                "smith2007",
                "smith2008"
              ],
              "learned": "Animal recordings establish central ITD tuning under selected stimulation conditions; modeling proposes how input synchrony and rate can constrain it.",
              "next": "How does central tuning vary with rate or stimulation mode?"
            },
            {
              "question": "Are acoustic and electrical neural representations equivalent?",
              "papers": [
                "chung2016",
                "vollmer2018"
              ],
              "learned": "Central sensitivity depends on rate and stimulation conditions; population-level similarity does not imply identical neural responses.",
              "next": "Can hearing history explain reduced central sensitivity?"
            }
          ]
        },
        {
          "label": "B · Does early auditory deprivation explain poor sensitivity?",
          "stages": [
            {
              "question": "Does early acoustic experience support binaural development?",
              "papers": [
                "kapfer2002",
                "litovsky2012",
                "hancock2010",
                "hancock2013",
                "chung2019"
              ],
              "learned": "Developmental, human behavioral and animal neural studies motivate deprivation-related limitations. They cannot be treated as the same type of evidence.",
              "next": "Is early acoustic experience necessary for good ITD sensitivity?"
            },
            {
              "question": "Can neural and behavioral ITD sensitivity remain after early deprivation?",
              "papers": [
                "rosskothen2021",
                "buck2021",
                "sunwoo2021",
                "buck2023"
              ],
              "learned": "Animal evidence shows retained or stimulation-dependent sensitivity under selected conditions. Retention and recovery are distinct; animal results do not establish human recovery.",
              "next": "Does the form of delivered timing influence this retained capacity?"
            },
            {
              "question": "Can early-deafened implanted animals use precise pulse timing better than envelope timing?",
              "papers": [
                "schnupp2025",
                "fang2026"
              ],
              "learned": "Behavioral results and inferior colliculus recordings favor pulse-timing ITDs in the tested rats, challenging an explanation based solely on early deafness.",
              "next": "Why do human CI listeners often struggle even with controlled timing cues?"
            }
          ]
        },
        {
          "label": "C · Is available information effectively utilized?",
          "stages": [
            {
              "question": "Can hearing history alone explain the variability in humans?",
              "papers": [
                "ehlers2017",
                "thakkar2020",
                "cleary2022",
                "ihlefeld2015"
              ],
              "learned": "Cue-specific deficits, variability and monaural–binaural associations motivate alternative or shared temporal limitations; behavior alone does not locate them.",
              "next": "Could experience with unreliable cues change how available information is used?"
            },
            {
              "question": "Does prolonged stimulation experience alter central coding or cue weighting?",
              "papers": [
                "carlyon2025",
                "vollmer2011",
                "vollmer2017"
              ],
              "learned": "The review presents competing viewpoints. Experience-dependent cue reweighting is a hypothesis, not established human causation.",
              "next": "Is information weakly encoded, poorly utilized, or both? Cross-sectional EEG and behavior can assess associations; longitudinal exposure or training would be needed to test changes over time."
            }
          ]
        }
      ]
    },
    {
      "id": "measurement",
      "label": "Outcome measurements",
      "color": "#816b9c",
      "question": "Do behavioral thresholds fully characterize binaural perception?",
      "paths": [
        {
          "label": "Psychophysics · sensitivity",
          "papers": [
            "laback2015",
            "ehlers2016"
          ]
        },
        {
          "label": "Eye tracking · decision dynamics",
          "papers": [
            "winn2019",
            "peng2020",
            "peng2026"
          ]
        },
        {
          "label": "EEG · preliminary reading",
          "papers": [
            "undurraga2016",
            "hu2024"
          ],
          "note": "Starting points only; a full EEG evidence review remains to be developed."
        }
      ],
      "conclusion": "JNDs, gaze and EEG provide complementary measures, not additional biological causes.",
      "target": "study1",
      "story": [
        {
          "label": "A · Psychophysics and perceptual decisions",
          "stages": [
            {
              "question": "Do behavioral thresholds capture all meaningful processing differences?",
              "papers": [
                "laback2015",
                "ehlers2016"
              ],
              "learned": "Thresholds quantify sensitivity and variability but similar thresholds need not imply identical perceptual processes.",
              "next": "Can we observe the development of a perceptual decision?"
            },
            {
              "question": "Can gaze reveal differences hidden by the final response?",
              "papers": [
                "winn2019",
                "peng2020",
                "peng2026"
              ],
              "learned": "Eye tracking adds time-resolved evidence about decisions and uncertainty; it is not a direct readout of auditory neural encoding.",
              "next": "Can neural measures help explain the observed behavioral patterns?"
            }
          ]
        },
        {
          "label": "B · EEG — preliminary evidence",
          "stages": [
            {
              "question": "Can electrophysiology measure neural sensitivity to binaural changes?",
              "papers": [
                "undurraga2016",
                "hu2024"
              ],
              "learned": "These studies motivate objective timing-sensitive responses and comparison of TFS and ENV cues. Protocols, artifacts, generators and behavioral correspondence require a separate review.",
              "next": "How do neural responses relate to sensitivity and gaze dynamics? Scalp EEG alone cannot isolate peripheral versus central mechanisms or establish causal cue utilization."
            }
          ]
        }
      ]
    }
  ],
  "studies": [
    {
      "id": "study1",
      "label": "Study 1",
      "title": "Binaural sensitivity and decision-making",
      "question": "How does temporal representation influence discrimination and the development of a perceptual decision?",
      "methods": [
        "Typical-hearing acoustic benchmark",
        "ITD/ILD × TFS/ENV conceptual comparison",
        "Psychophysics and eye tracking"
      ],
      "contribution": "Characterize sensitivity and decision dynamics; stimulus conditions differ in more than TFS availability.",
      "papers": [
        "bernstein2002",
        "laback2007",
        "laback2011",
        "winn2019",
        "peng2020",
        "laback2015",
        "majdak2009",
        "vanhoesel2009",
        "noel2013",
        "anderson2019",
        "peng2026"
      ]
    },
    {
      "id": "study2",
      "label": "Study 2",
      "title": "Individual differences",
      "question": "Are listeners affected by temporal representations similarly or differently?",
      "methods": [
        "Typical-hearing psychophysics",
        "Within-cue TFS–ENV relationships",
        "Individual variability and practice"
      ],
      "contribution": "Characterize distributions and associations, not definitive clinical norms.",
      "papers": [
        "ehlers2017",
        "thakkar2020",
        "anderson2019",
        "ihlefeld2015"
      ]
    },
    {
      "id": "study3",
      "label": "Study 3",
      "title": "Neural encoding and clinical translation",
      "question": "How do neural measures relate to behavioral sensitivity?",
      "methods": [
        "Acoustic and controlled electrical stimulation concepts",
        "EEG and discrimination sensitivity",
        "Typical-hearing and bilateral CI comparisons"
      ],
      "contribution": "Assess associations between neural and behavioral sensitivity; scalp EEG cannot independently localize peripheral versus central limitations, prove causal utilization, or isolate hearing history. EEG literature remains preliminary.",
      "papers": [
        "carlyon2025",
        "laback2011",
        "litovsky2012",
        "rosskothen2021",
        "schnupp2025",
        "fang2026",
        "vollmer2018",
        "hu2024",
        "undurraga2016",
        "anderson2019",
        "colburn2009"
      ]
    }
  ],
  "future": [
    {
      "id": "reweighting",
      "title": "Experience-dependent cue reweighting",
      "text": "Does reliable stimulation change the weight assigned to ITDs? Requires longitudinal exposure or training with appropriate controls."
    },
    {
      "id": "plasticity",
      "title": "Retained capacity and plasticity",
      "text": "Can sensitivity improve over time? Distinguish retained ability from recovery of damaged circuitry; animal findings do not establish human recovery."
    },
    {
      "id": "encoding",
      "title": "Encoding versus utilization",
      "text": "Compare EEG and behavior cross-sectionally; causal claims require additional experimental manipulation."
    },
    {
      "id": "modeling",
      "title": "Computational modeling",
      "text": "Explore how different representations affect modeled auditory nerve timing and population activity and how brainstem models respond. Anderson provides behavioral constraints; model predictions require validation and do not uniquely identify mechanisms.",
      "papers": [
        "kipping2022",
        "goldsworthy2022",
        "colburn2009",
        "anderson2019"
      ]
    },
    {
      "id": "history",
      "title": "Hearing history and development",
      "text": "Age and hearing-history associations are exploratory; disentangling experience, age, and neural health requires adequate recruitment and design."
    }
  ],
  "relationships": [
    {
      "source": "gray2021",
      "target": "delivery",
      "type": "informs"
    },
    {
      "source": "dennison",
      "target": "delivery",
      "type": "informs"
    },
    {
      "source": "bernstein2002",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "laback2007",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "laback2011",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "anderson2019",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "ehlers2016",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "winn2019",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "peng2020",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "bernstein2002",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "laback2007",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "laback2011",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "winn2019",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "peng2020",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "ehlers2017",
      "target": "study2",
      "type": "motivates"
    },
    {
      "source": "thakkar2020",
      "target": "study2",
      "type": "motivates"
    },
    {
      "source": "carlyon2025",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "laback2011",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "litovsky2012",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "rosskothen2021",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "representation",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "measurement",
      "target": "study1",
      "type": "provides methodology"
    },
    {
      "source": "measurement",
      "target": "study3",
      "type": "provides methodology"
    },
    {
      "source": "study1",
      "target": "study2",
      "type": "extends"
    },
    {
      "source": "study2",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "dennison2024",
      "target": "delivery",
      "type": "informs"
    },
    {
      "source": "laback2015",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "majdak2009",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "vanhoesel2009",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "noel2013",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "schnupp2025",
      "target": "representation",
      "type": "informs"
    },
    {
      "source": "laback2015",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "hartmann1984",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "dynes1992",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "goldsworthy2022",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "carlyondeeks2013",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "carlyondeeks2015",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "kipping2022",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "colburn2009",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "carlyon2025",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "colburn2009",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "smith2007",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "smith2008",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "chung2016",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "vollmer2018",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "kapfer2002",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "litovsky2012",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "hancock2010",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "hancock2013",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "chung2019",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "rosskothen2021",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "buck2021",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "sunwoo2021",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "buck2023",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "schnupp2025",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "fang2026",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "ehlers2017",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "thakkar2020",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "cleary2022",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "ihlefeld2015",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "vollmer2011",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "vollmer2017",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "laback2015",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "peng2026",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "undurraga2016",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "hu2024",
      "target": "measurement",
      "type": "informs"
    },
    {
      "source": "laback2015",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "majdak2009",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "vanhoesel2009",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "noel2013",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "anderson2019",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "peng2026",
      "target": "study1",
      "type": "motivates"
    },
    {
      "source": "anderson2019",
      "target": "study2",
      "type": "motivates"
    },
    {
      "source": "ihlefeld2015",
      "target": "study2",
      "type": "motivates"
    },
    {
      "source": "schnupp2025",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "fang2026",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "vollmer2018",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "hu2024",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "undurraga2016",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "anderson2019",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "colburn2009",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "kipping2022",
      "target": "modeling",
      "type": "provides methodology"
    },
    {
      "source": "goldsworthy2022",
      "target": "modeling",
      "type": "provides methodology"
    },
    {
      "source": "colburn2009",
      "target": "modeling",
      "type": "provides methodology"
    },
    {
      "source": "anderson2019",
      "target": "modeling",
      "type": "provides methodology"
    },
    {
      "source": "delivery",
      "target": "representation",
      "type": "motivates"
    },
    {
      "source": "representation",
      "target": "peripheral",
      "type": "informs"
    },
    {
      "source": "peripheral",
      "target": "central",
      "type": "informs"
    },
    {
      "source": "central",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "peripheral",
      "target": "study3",
      "type": "motivates"
    },
    {
      "source": "representation",
      "target": "study2",
      "type": "motivates"
    },
    {
      "source": "central",
      "target": "study2",
      "type": "informs"
    }
  ],
  "reviewFields": [
    "Scientific background",
    "Research question",
    "Relationship to previous studies",
    "Participants and design",
    "Stimulus generation and paradigm",
    "Main findings",
    "Statistical findings",
    "Authors’ interpretation",
    "Alternative explanations and limitations",
    "Unresolved research questions",
    "Relevance"
  ],
  "modulators": {
    "title": "Hearing history, deprivation and experience",
    "text": "Cross-cutting factors affecting peripheral neural survival and excitability as well as central development, plasticity and cue use. Age, neural health, onset and duration of deafness, and stimulation experience may covary; they are not independent causal factors established by cross-sectional comparisons.",
    "targets": [
      "peripheral",
      "central"
    ]
  },
  "paperLinks": [
    {
      "from": "bernstein2002",
      "to": "laback2011",
      "type": "builds on",
      "why": "Laback took apart the envelope features behind the transposed-tone advantage."
    },
    {
      "from": "smith2007",
      "to": "smith2008",
      "type": "extends",
      "why": "Same cat model; moves from unmodulated to amplitude-modulated pulse trains."
    },
    {
      "from": "smith2008",
      "to": "noel2013",
      "type": "tests in humans",
      "why": "Noel asked whether the modulation benefit seen in cat neurons appears in human CI users."
    },
    {
      "from": "smith2007",
      "to": "colburn2009",
      "type": "models",
      "why": "The brainstem model is compared with IC recordings like these."
    },
    {
      "from": "smith2007",
      "to": "hancock2010",
      "type": "builds on",
      "why": "Hancock contrasted Smith's near-normal coding in acutely deafened cats with congenitally deaf cats."
    },
    {
      "from": "hancock2010",
      "to": "hancock2013",
      "type": "builds on",
      "why": "Adds a long-term adult-deafened group to separate onset from duration."
    },
    {
      "from": "chung2016",
      "to": "chung2019",
      "type": "extends",
      "why": "Same unanesthetized rabbit model, now with neonatal deafening."
    },
    {
      "from": "chung2019",
      "to": "sunwoo2021",
      "type": "builds on",
      "why": "Tests whether chronic stimulation reverses the early-deaf degradation."
    },
    {
      "from": "hancock2010",
      "to": "rosskothen2021",
      "type": "challenges",
      "why": "Near-normal ITD learning in neonatally deaf rats questions deprivation as the main cause."
    },
    {
      "from": "rosskothen2021",
      "to": "buck2021",
      "type": "builds on",
      "why": "Neural recordings in the same rat model."
    },
    {
      "from": "hancock2010",
      "to": "buck2021",
      "type": "challenges",
      "why": "Early deafness did not reduce the share of ITD-sensitive neurons in rats."
    },
    {
      "from": "rosskothen2021",
      "to": "buck2023",
      "type": "builds on",
      "why": "Same behaving rat model, now varying pulse rate."
    },
    {
      "from": "vanhoesel2009",
      "to": "buck2023",
      "type": "qualifies",
      "why": "Rats kept ITD sensitivity up to 900 pps, above the human rate limit."
    },
    {
      "from": "rosskothen2021",
      "to": "schnupp2025",
      "type": "builds on",
      "why": "Same rat model, now comparing pulse-timing vs envelope ITDs."
    },
    {
      "from": "schnupp2025",
      "to": "fang2026",
      "type": "builds on",
      "why": "Neural recordings test the behavioral pulse-timing advantage."
    },
    {
      "from": "hancock2010",
      "to": "vollmer2018",
      "type": "supports",
      "why": "Similar electric and acoustic coding in hearing animals points to deprivation as the cause."
    },
    {
      "from": "vollmer2011",
      "to": "vollmer2017",
      "type": "extends",
      "why": "Same cats; moves from cortex to midbrain."
    },
    {
      "from": "carlyondeeks2013",
      "to": "carlyondeeks2015",
      "type": "extends",
      "why": "Fuller set of ECAP and pitch experiments."
    },
    {
      "from": "dennison",
      "to": "dennison2024",
      "type": "builds on",
      "why": "After sync alone failed, a synchronized processor deliberately codes ITDs."
    },
    {
      "from": "dennison",
      "to": "dennison2026",
      "type": "builds on",
      "why": "Synchronized hardware plus coordinated peak-picking."
    },
    {
      "from": "gray2021",
      "to": "dennison2026",
      "type": "tests a fix for",
      "why": "Gray showed asymmetric peak-picking degrades ITDs; Dennison 2026 coordinates it."
    },
    {
      "from": "dennison2024",
      "to": "borjigin2026",
      "type": "builds on",
      "why": "Another personalized ITD-delivery strategy from the same lab."
    },
    {
      "from": "ehlers2016",
      "to": "ehlers2017",
      "type": "builds on",
      "why": "Normal-hearing child benchmark first, then children with bilateral CIs."
    },
    {
      "from": "litovsky2010",
      "to": "ehlers2017",
      "type": "extends",
      "why": "Onset-of-deafness effects examined in children."
    },
    {
      "from": "litovsky2010",
      "to": "thakkar2020",
      "type": "extends",
      "why": "Larger sample (46) and more patient factors."
    },
    {
      "from": "litovsky2010",
      "to": "litovsky2012",
      "type": "summarized in",
      "why": "Lab overview discusses onset-age effects."
    },
    {
      "from": "winn2019",
      "to": "peng2020",
      "type": "borrows method",
      "why": "Eye-gaze decision measure adapted for children."
    },
    {
      "from": "peng2020",
      "to": "peng2026",
      "type": "extends",
      "why": "Gaze-based decision measures applied to bilateral CI users."
    },
    {
      "from": "smithdelgutte2007ep",
      "to": "hudietz2015",
      "type": "tests in humans",
      "why": "BIC-based electrode pairing compared with pitch and ITD in CI users."
    },
    {
      "from": "smithdelgutte2007ep",
      "to": "he2012",
      "type": "tests in humans",
      "why": "BIC compared with interaural pitch matching in CI users."
    },
    {
      "from": "hudietz2015",
      "to": "bernstein2021",
      "type": "supports",
      "why": "Both find binaural measures, not pitch, track true place match."
    },
    {
      "from": "bernstein2021",
      "to": "cleary2022",
      "type": "builds on",
      "why": "Same group, CT-based mismatch related to ITD thresholds."
    },
    {
      "from": "cleary2022",
      "to": "gibbs2026",
      "type": "builds on",
      "why": "Same group adds loudness and electrode-neural interface predictors."
    },
    {
      "from": "long2003",
      "to": "poon2009",
      "type": "extends",
      "why": "Electrode pairing effects measured in more listeners and over time."
    },
    {
      "from": "laback2007",
      "to": "labackmajdak2008",
      "type": "tests a fix for",
      "why": "Jitter is proposed to overcome the loss of ongoing ITD sensitivity at high pulse rates."
    },
    {
      "from": "seeber2008",
      "to": "aronoff2010",
      "type": "tests directly",
      "why": "Independent ITD/ILD manipulation in more listeners."
    },
    {
      "from": "grantham2008",
      "to": "aronoff2010",
      "type": "tests directly",
      "why": "Directly tests the ILD-dominance inferred from thresholds."
    },
    {
      "from": "grantham2008",
      "to": "kelvasa2015",
      "type": "models",
      "why": "Model reproduces ILD-dominated localization errors."
    },
    {
      "from": "wiggins2011",
      "to": "archerboyd2019",
      "type": "extends",
      "why": "From compression in general to unlinked CI AGC with head movement."
    },
    {
      "from": "gordon2012",
      "to": "easwar2017",
      "type": "builds on",
      "why": "Brainstem binaural interaction is present; Easwar asks about cortex."
    },
    {
      "from": "undurraga2016",
      "to": "hu2024",
      "type": "borrows method",
      "why": "EEG measures of ITD change developed toward CI use."
    }
  ],
  "scope": "Bilateral cochlear implants only. Bimodal (CI plus hearing aid) and single-sided deafness are out of scope.",
  "linkTypes": {
    "builds on": "The later study was designed because of the earlier result.",
    "extends": "Same question or model, pushed to new conditions or groups.",
    "tests in humans": "An animal or model finding checked in human CI users.",
    "tests directly": "A cleaner, more direct test of an earlier inference.",
    "tests a fix for": "Tries a solution to a problem the earlier study exposed.",
    "challenges": "The later result argues against the earlier interpretation.",
    "qualifies": "The later result limits where the earlier rule holds.",
    "supports": "The later result agrees with the earlier interpretation.",
    "models": "A computational model reproduces the earlier data.",
    "borrows method": "Reuses the earlier paradigm or measure.",
    "summarized in": "The later paper reviews the earlier one."
  }
};
