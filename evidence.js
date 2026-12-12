globalThis.FRESHWATER_EVIDENCE = {
  outcomes: [
    {
      id: "richness",
      label: "Parasite species"
    },
    {
      id: "burden",
      label: "Infection and abundance"
    },
    {
      id: "condition",
      label: "Fish condition"
    }
  ],
  studies: [
    {
      id: "sheath",
      name: "Sheath et al. (2015)",
      place: "England and Wales",
      caption: "Seven introduced freshwater fish species",
      doi: "https://doi.org/10.1007/s10530-015-0857-8",
      hypothesis: "Do freshwater fish carry the same parasite species in their native and introduced ranges? Does picking up local parasites change the total count?",
      method: "Compared species and genus counts across the two ranges. The study distinguishes native-range parasites still recorded in the introduced range from the full set of parasites recorded there.",
      context: "Introduced-range data came mainly from English and Welsh surveys of lowland still waters in 2005–2013. Native-range data came from published studies. Sampling effort differed.",
      evidenceTakeaway: "Few original parasites were recorded after introduction, consistent with the loss of part of the original parasite fauna. Once newly acquired parasites were included, there was no clear evidence of fewer parasite species per population.",
      evidenceLimit: "The study recorded parasite presence, not infection prevalence, parasite abundance per fish, or host condition.",
      workbook: [
        "Row 241 · Across ranges, infestation: Supported."
      ],
      results: {
        richness: [
          {
            label: "16 of 188 original host–parasite records also found after introduction",
            kind: "finding",
            text: "The counts sum parasite species separately for each of the seven fish species. The 188 records are not a count of individual fish or parasites. The 16 shared records are 8.5% of the native-range total.",
            source: [
              "Table 1 · p. 2237",
              "https://eprints.bournemouth.ac.uk/22885/1/BIOL%20INV.10.1007_s10530-015-0857-8.pdf#page=3"
            ]
          },
          {
            label: "No clear difference in total species per population",
            kind: "no-clear-difference",
            text: "When newly acquired parasites were included, the authors found no clear difference in overall parasite species or genus counts per population.",
            source: [
              "Figure 1b · p. 2240",
              "https://eprints.bournemouth.ac.uk/22885/1/BIOL%20INV.10.1007_s10530-015-0857-8.pdf#page=6"
            ]
          }
        ],
        burden: [
          {
            label: "Not measured",
            kind: "not-measured",
            text: "The surveys recorded which parasites were present, but not how many fish were infected or how many individual parasites each fish carried.",
            source: [
              "Data collection · p. 2238",
              "https://eprints.bournemouth.ac.uk/22885/1/BIOL%20INV.10.1007_s10530-015-0857-8.pdf#page=4"
            ]
          }
        ],
        condition: [
          {
            label: "Not measured",
            kind: "not-measured",
            text: "The study compared records of parasite species and genera. It did not test how infection relates to fish body condition.",
            source: [
              "Data collection · p. 2238",
              "https://eprints.bournemouth.ac.uk/22885/1/BIOL%20INV.10.1007_s10530-015-0857-8.pdf#page=4"
            ]
          }
        ]
      }
    },
    {
      id: "pettersen",
      name: "Pettersen et al. (2016)",
      place: "Norway",
      caption: "Minnows from native and introduced populations",
      doi: "https://doi.org/10.1186/s13071-016-1306-y",
      hypothesis: "Do introduced minnows carry fewer kinds of Gyrodactylus, get infected less often, or carry fewer parasites per fish?",
      method: "Examined minnow tail fins. Richness, prevalence and abundance were analysed in different subsets. The abundance model took sampling population and host genetic variation into account.",
      context: "The overall study reports 1,278 fish from 14 native and 29 introduced populations within Norway. It covers one parasite genus and one body site; the populations were not matched sources and recipients.",
      evidenceTakeaway: "Introduced minnows carried fewer parasites per fish in the restricted abundance analysis, but there was no clear difference in the number of parasite species or the proportion of fish infected. The evidence for enemy release depends on which outcome is measured.",
      evidenceLimit: "The paper gives inconsistent positive-population counts. The abundance result here uses the 880-fish analysis as reported, not the full sample or the infected-fish-only analysis. For prevalence, this summary uses the authors’ qualitative conclusion rather than the inconsistent printed test details.",
      workbook: [
        "Row 256 · Across ranges, infestation: Undecided."
      ],
      results: {
        richness: [
          {
            label: "Four parasite species estimated in each group",
            kind: "no-clear-difference",
            text: "The estimated number of Gyrodactylus species was four in each group. The richness analysis used 10 native and 11 introduced populations.",
            source: [
              "Methods and results · PDF p. 7",
              "https://link.springer.com/content/pdf/10.1186/s13071-016-1306-y.pdf#page=7"
            ]
          }
        ],
        burden: [
          {
            label: "No clear difference in the proportion infected",
            kind: "no-clear-difference",
            text: "The authors reported no detectable difference in the proportion of minnows infected (prevalence). This summary uses their qualitative conclusion; see the caveat in Study details.",
            source: [
              "Species diversity and prevalence · PDF p. 7",
              "https://link.springer.com/content/pdf/10.1186/s13071-016-1306-y.pdf#page=7"
            ]
          },
          {
            label: "Fewer parasites per fish in introduced populations",
            kind: "finding",
            text: "In the 880-fish analysis restricted to populations where the parasite was detected, the mean was 0.35 per fish in introduced populations and 0.64 in native populations.",
            source: [
              "Results and Table 4 · PDF pp. 7–9",
              "https://link.springer.com/content/pdf/10.1186/s13071-016-1306-y.pdf#page=9"
            ]
          }
        ],
        condition: [
          {
            label: "Not measured",
            kind: "not-measured",
            text: "The study measured parasites and host genetic variation. It did not test how parasite counts relate to body condition.",
            source: [
              "Study aims and methods · PDF p. 3",
              "https://link.springer.com/content/pdf/10.1186/s13071-016-1306-y.pdf#page=3"
            ]
          }
        ]
      }
    },
    {
      id: "lacerda",
      name: "Lacerda et al. (2013)",
      place: "Brazil",
      caption: "One cichlid in its native and introduced basins",
      doi: "https://doi.org/10.1007/s00436-012-3135-z",
      hypothesis: "Do introduced Cichla piquiti carry fewer internal parasites or show a weaker link between parasites and poor body condition?",
      method: "Compared 24 native-range and 27 introduced-range fish. Body condition was measured as weight relative to expected weight for length. A separate comparison used other predator species in the introduced basin.",
      context: "The two samples came from one reservoir each, in the Tocantins and Paraná basins, on different dates. The within-Paraná comparison changes host species.",
      evidenceTakeaway: "One parasite was associated with poorer condition only in the native sample, while another was associated with poorer condition in both samples. The evidence is mixed and does not show a general reduction in harm after introduction.",
      evidenceLimit: "The study cannot separate differences due to introduction status from differences due to the two sites or dates. Body condition is not a measure of invasion success.",
      workbook: [
        "Row 182 · Within the invaded area, infestation: Undecided.",
        "Row 183 · Across ranges, infestation: Questioned.",
        "Row 184 · Across ranges, performance: Supported."
      ],
      results: {
        richness: [
          {
            label: "No clear difference in parasite taxa per fish",
            kind: "no-clear-difference",
            text: "Seven internal parasite taxa were reported per basin after excluding an accidental record. The authors found no clear difference in the number of taxa per fish.",
            source: [
              "Results and Table 1 · pp. 282–283",
              "https://www.otago.ac.nz/parasitegroup/PDF%20papers/Lacerdaetal2013-PRes.pdf#page=4"
            ]
          }
        ],
        burden: [
          {
            label: "One parasite was more abundant in the native basin",
            kind: "finding",
            text: "Across basins, Contracaecum was generally more abundant in the native sample. In the separate within-Paraná comparison its abundance did not differ detectably between the introduced fish and either native comparator.",
            source: [
              "Results and Table 2 · pp. 282, 285",
              "https://www.otago.ac.nz/parasitegroup/PDF%20papers/Lacerdaetal2013-PRes.pdf#page=7"
            ]
          }
        ],
        condition: [
          {
            label: "One parasite linked to poorer condition only in the native basin",
            kind: "finding",
            text: "Higher counts of one tapeworm, S. megalodiscus, were associated with poorer body condition in the native sample only.",
            source: [
              "Figure 2E · p. 284",
              "https://www.otago.ac.nz/parasitegroup/PDF%20papers/Lacerdaetal2013-PRes.pdf#page=6"
            ]
          },
          {
            label: "Another linked to poorer condition in both basins",
            kind: "finding",
            text: "Higher Contracaecum abundance was associated with poorer condition in both samples. There was no general absence of negative associations after introduction.",
            source: [
              "Results and Figure 2F · pp. 282, 284",
              "https://www.otago.ac.nz/parasitegroup/PDF%20papers/Lacerdaetal2013-PRes.pdf#page=6"
            ]
          }
        ]
      }
    }
  ]
};
