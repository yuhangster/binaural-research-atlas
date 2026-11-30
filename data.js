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
      }
    },
    "dennison": {
      "id": "dennison",
      "label": "Dennison et al. · 2022",
      "summary": "Hardware synchronization alone did not significantly improve group localization or spatial release from masking.",
      "status": "Primary publication checked",
      "title": "The impact of synchronized cochlear implant sampling and stimulation on free-field spatial hearing outcomes: comparing the ciPDA research processor to clinical processors",
      "doi": "10.1097/AUD.0000000000001179",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9174346/",
      "verified": true,
      "review": {
        "Research question": "Does bilateral hardware synchronization alone improve functional spatial hearing?",
        "Participants and design": "Ten bilateral CI listeners compared synchronized and clinical processors without deliberate spatial cue enhancement.",
        "Main findings": "No significant localization improvement (p = 0.62) or group spatial-release-from-masking improvement (p = 0.21).",
        "Unresolved research questions": "Can deliberate binaural sound coding improve access and outcomes beyond shared hardware?"
      }
    },
    "bernstein2002": {
      "id": "bernstein2002",
      "label": "Bernstein & Trahiotis · 2002",
      "summary": "Transposed stimuli can improve high-frequency ITD sensitivity.",
      "status": "Bibliography / abstract checked",
      "title": "Enhancing sensitivity to interaural delays at high frequencies by using “transposed stimuli”",
      "doi": "10.1121/1.1497620",
      "source": "https://pubmed.ncbi.nlm.nih.gov/12243151/",
      "verified": true
    },
    "laback2007": {
      "id": "laback2007",
      "label": "Laback et al. · 2007",
      "summary": "Pulse rate and the contribution of onset versus ongoing ITDs.",
      "status": "To verify"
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
      "reviewDocument": "reviews/laback-2011.html"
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
      }
    },
    "carlyon2025": {
      "id": "carlyon2025",
      "label": "Carlyon et al. · 2025",
      "summary": "Review of biological limits and the potential influence of stimulation experience on temporal perception.",
      "status": "Bibliography / abstract checked",
      "title": "Limitations on Temporal Processing by Cochlear Implant Users: A Compilation of Viewpoints",
      "doi": "10.1177/23312165251317006",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12076235/",
      "verified": true
    },
    "kapfer2002": {
      "id": "kapfer2002",
      "label": "Kapfer et al. · 2002",
      "summary": "Experience-dependent refinement of inhibitory inputs to binaural neurons.",
      "status": "To verify"
    },
    "litovsky2012": {
      "id": "litovsky2012",
      "label": "Litovsky et al. · 2012",
      "summary": "Early acoustic hearing experience is associated with ITD sensitivity.",
      "status": "To verify"
    },
    "hancock2013": {
      "id": "hancock2013",
      "label": "Hancock et al. · 2013",
      "summary": "Auditory deprivation and neural ITD tuning in animal models.",
      "status": "To verify"
    },
    "ehlers2017": {
      "id": "ehlers2017",
      "label": "Ehlers et al. · 2017",
      "summary": "ILD sensitivity may be more consistently retained than ITD sensitivity in children with bilateral CIs.",
      "status": "To verify"
    },
    "thakkar2020": {
      "id": "thakkar2020",
      "label": "Thakkar et al. · 2020",
      "summary": "Individual variability in binaural sensitivity.",
      "status": "To verify"
    },
    "cleary2022": {
      "id": "cleary2022",
      "label": "Cleary et al. · 2022",
      "summary": "Poor ITD sensitivity may also follow adult-onset deafness.",
      "status": "To verify"
    },
    "rosskothen2021": {
      "id": "rosskothen2021",
      "label": "Rosskothen-Kuhl et al. · 2021",
      "summary": "Behavioral ITD sensitivity in neonatally deafened rats implanted as adults.",
      "status": "To verify"
    },
    "sunwoo2021": {
      "id": "sunwoo2021",
      "label": "Sunwoo et al. · 2021",
      "summary": "Chronic bilateral stimulation and neural ITD sensitivity in deafened rabbits.",
      "status": "To verify"
    },
    "buck2023": {
      "id": "buck2023",
      "label": "Buck et al. · 2023",
      "summary": "ITD sensitivity in implanted rats at relatively high pulse rates.",
      "status": "To verify"
    },
    "vollmer": {
      "id": "vollmer",
      "label": "Vollmer and colleagues",
      "summary": "Experience-dependent neural temporal processing; specific publications to identify.",
      "status": "To verify"
    },
    "ehlers2016": {
      "id": "ehlers2016",
      "label": "Ehlers et al. · 2016",
      "summary": "Child–adult binaural discrimination comparisons under tested conditions.",
      "status": "To verify"
    },
    "winn2019": {
      "id": "winn2019",
      "label": "Winn et al. · 2019",
      "summary": "Eye tracking as a measure of cue-dependent perceptual dynamics.",
      "status": "To verify"
    },
    "peng2020": {
      "id": "peng2020",
      "label": "Peng et al. · 2020",
      "summary": "Similar discrimination thresholds can coexist with different response dynamics.",
      "status": "To verify"
    },
    "kipping2022": {
      "id": "kipping2022",
      "label": "Kipping & Nogueira · 2022",
      "summary": "Single-fiber electric-acoustic stimulation model.",
      "status": "To verify",
      "title": "A Computational Model of a Single Auditory Nerve Fiber for Electric-Acoustic Stimulation",
      "code": "https://github.com/APGDHZ/Single-fiber-EAS-model"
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
      }
    },
    "majdak2009": {
      "id": "majdak2009",
      "label": "Majdak & Laback · 2009",
      "title": "Effects of center frequency and rate on the sensitivity to interaural delay in high-frequency click trains",
      "summary": "Varied center frequency and rate in bandpass-filtered acoustic pulse trains to investigate ongoing envelope ITD sensitivity.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/19507973/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "vanhoesel2009": {
      "id": "vanhoesel2009",
      "label": "van Hoesel et al. · 2009",
      "title": "Interaural time-delay sensitivity in bilateral cochlear implant users: effects of pulse rate, modulation rate, and place of stimulation",
      "summary": "Direct electrical tests found rate-dependent ITD sensitivity and no significant place effect within the tested electrode locations; not evidence that place never matters.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/19513792/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "noel2013": {
      "id": "noel2013",
      "label": "Noel & Eddington · 2013",
      "title": "Sensitivity of bilateral cochlear implant users to fine-structure and envelope interaural time differences",
      "summary": "Compared pulse-timing, envelope and combined ITDs across electrical carrier and modulation rates; high carrier rates can support envelope ITD sensitivity under suitable modulation.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/23556598/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "hartmann1984": {
      "id": "hartmann1984",
      "label": "Hartmann et al. · 1984",
      "title": "Response of the auditory nerve to electrical stimulation of the cochlea",
      "summary": "Cat auditory nerve recordings show stronger phase locking to electric stimulation than acoustic stimulation at low rates; precise firing alone does not establish effective binaural coding.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/6546751/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "dynes1992": {
      "id": "dynes1992",
      "label": "Dynes & Delgutte · 1992",
      "title": "Phase-locking of auditory-nerve discharges to sinusoidal electric stimulation of the cochlea",
      "summary": "Auditory nerve responses can remain synchronized at high electrical stimulation frequencies; phase locking does not imply a spike on every cycle.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/1559909/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "carlyondeeks2013": {
      "id": "carlyondeeks2013",
      "label": "Carlyon & Deeks · 2013",
      "title": "Relationships between auditory nerve activity and temporal pitch perception in cochlear implant users",
      "summary": "Measured human ECAPs and monaural rate discrimination in the same listeners and stimuli; peripheral response information alone did not explain behavioral temporal limits.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/23716242/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "carlyondeeks2015": {
      "id": "carlyondeeks2015",
      "label": "Carlyon & Deeks · 2015",
      "title": "Combined neural and behavioural measures of temporal pitch perception in cochlear implant users",
      "summary": "Manipulating ECAP modulation with a prepulse did not improve rate discrimination; population ECAP measures are not a direct test of binaural encoding.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/26627764/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "goldsworthy2022": {
      "id": "goldsworthy2022",
      "label": "Goldsworthy · 2022",
      "title": "Computational Modeling of Synchrony in the Auditory Nerve in Response to Acoustic and Electric Stimulation",
      "summary": "Compared modeled auditory nerve synchrony and activation patterns for acoustic and electric stimulation; supplies a peripheral modeling framework, not proof of a central perceptual mechanism.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/35782089/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.3389/fncom.2022.889992"
    },
    "colburn2009": {
      "id": "colburn2009",
      "label": "Colburn et al. · 2009",
      "title": "Models of brainstem responses to bilateral electrical stimulation",
      "summary": "A biophysical model of binaural brainstem neurons predicts that synchronous high-rate inputs can saturate responses and constrain ITD sensitivity; a mechanistic prediction linking periphery and central coding.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18941838/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "smith2007": {
      "id": "smith2007",
      "label": "Smith & Delgutte · 2007",
      "title": "Neural ITD sensitivity with bilateral cochlear implants",
      "summary": "Inferior colliculus recordings in acutely deafened cats show central ITD tuning under controlled electrical stimulation, particularly at low rates.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/17581961/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "smith2008": {
      "id": "smith2008",
      "label": "Smith & Delgutte · 2008",
      "title": "Neural coding of ITDs in amplitude-modulated electrical pulse trains",
      "summary": "Investigated central responses to timing in modulated electrical stimulation and the influence of temporal stimulus representation.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/18287556/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "vollmer2018": {
      "id": "vollmer2018",
      "label": "Vollmer · 2018",
      "title": "Neural Processing of Acoustic and Electric Interaural Time Differences in Normal-Hearing Gerbils",
      "summary": "Recorded single neurons in the dorsal nucleus of the lateral lemniscus and inferior colliculus under both stimulation modes; broadly similar population coding does not require identical single-neuron tuning.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/29959238/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1523/JNEUROSCI.3328-17.2018"
    },
    "chung2016": {
      "id": "chung2016",
      "label": "Chung et al. · 2016",
      "title": "Neural ITD sensitivity across pulse rates",
      "summary": "Investigated rate dependence of central ITD sensitivity in unanesthetized rabbits.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/27194332/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "hancock2010": {
      "id": "hancock2010",
      "label": "Hancock et al. · 2010",
      "title": "Neural ITD sensitivity following congenital deafness",
      "summary": "Compared congenitally and acutely deafened implanted cats; congenital deafness reduced neural ITD sensitivity.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/20962228/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "chung2019": {
      "id": "chung2019",
      "label": "Chung et al. · 2019",
      "title": "Neural ITD sensitivity after neonatal deafening",
      "summary": "Compared neural ITD sensitivity in rabbits with differing hearing histories; neonatal deafening impaired sensitivity under tested conditions.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/30623319/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "buck2021": {
      "id": "buck2021",
      "label": "Buck et al. · 2021",
      "title": "Sensitivity to interaural time differences in the inferior colliculus of cochlear implanted rats with or without hearing experience",
      "summary": "Central recordings in implanted rats motivate retained neural capacity following early deprivation; sampling ITD range and resolution matters.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/34315027/",
      "status": "Provisional reading note · verify primary source",
      "verified": false
    },
    "schnupp2025": {
      "id": "schnupp2025",
      "label": "Schnupp et al. · 2025",
      "title": "Pulse timing dominates binaural hearing with cochlear implants",
      "summary": "Early-deafened rats implanted in adulthood showed much greater behavioral sensitivity to pulse-timing than envelope ITDs at tested rates; evidence of retained capacity despite deprivation, not established human generalization.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/40244669/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1073/pnas.2416697122"
    },
    "fang2026": {
      "id": "fang2026",
      "label": "Fang et al. · 2026",
      "title": "Neurophysiological sensitivity to envelope and pulse timing interaural time differences in cochlear implanted rats with different hearing experiences",
      "summary": "Inferior colliculus recordings in implanted rats showed stronger sensitivity to pulse-timing ITDs than envelope ITDs across the tested cohorts and conditions.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/42020190/",
      "status": "Publication record / abstract checked",
      "verified": true,
      "doi": "10.1113/JP290143"
    },
    "ihlefeld2015": {
      "id": "ihlefeld2015",
      "label": "Ihlefeld et al. · 2015",
      "title": "Limitations on Monaural and Binaural Temporal Processing in Bilateral Cochlear Implant Listeners",
      "summary": "Behavioral associations between monaural rate discrimination and binaural ITD sensitivity motivate a partly shared temporal limitation, but do not localize it.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/26105749/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "peng2026": {
      "id": "peng2026",
      "label": "Peng et al. · 2026",
      "title": "Binaural sensitivity and processing of envelope-based interaural difference cues by bilateral cochlear implant users with perilingual and postlingual onset of deafness",
      "summary": "Combined envelope ITD/ILD discrimination and concurrent gaze tracking in CI users with differing hearing histories.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/42007672/",
      "status": "Publication record / abstract checked",
      "verified": true
    },
    "undurraga2016": {
      "id": "undurraga2016",
      "label": "Undurraga et al. · 2016",
      "title": "Neural Representation of Interaural Time Differences in Humans—an Objective Measure that Matches Behavioural Performance",
      "summary": "Used EEG following responses to interaural phase modulation as an objective measure of binaural sensitivity; candidate methodology for further review.",
      "source": "https://doi.org/10.1007/s10162-016-0584-6",
      "status": "Preliminary EEG reading · abstract checked",
      "verified": true,
      "doi": "10.1007/s10162-016-0584-6"
    },
    "hu2024": {
      "id": "hu2024",
      "label": "Hu et al. · 2024",
      "title": "Rate dependent neural responses of interaural-time-difference cues in fine-structure and envelope",
      "summary": "In typical-hearing listeners, acoustic change complex responses to envelope ITD changes were smaller or absent compared with fine-structure ITD changes; method and stimulus controls warrant detailed review.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/38680894/",
      "status": "Preliminary EEG reading · abstract checked",
      "verified": true,
      "doi": "10.7717/peerj.17104"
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
            "vollmer"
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
                "vollmer"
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
      "source": "vollmer",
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
  }
};
