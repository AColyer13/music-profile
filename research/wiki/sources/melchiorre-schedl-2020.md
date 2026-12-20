# Melchiorre and Schedl 2020

Wiki status: `KEEP` for the sample and for the Spearman coefficients printed in section 5. Figure 1 was not read cell by cell.

## What was opened

Author PDF, opened 2026-11-17:

<https://hcai.at/assets/pdf/2020_umap_perscorr.pdf>

Alessandro B. Melchiorre and Markus Schedl. Personality Correlates of Music Audio Preferences for Modelling Music Listeners. Proceedings of the 28th ACM Conference on User Modeling, Adaptation and Personalization (UMAP ’20), July 14–17, 2020, Genoa, Italy. ACM, 5 pages. DOI 10.1145/3340631.3394874, printed in the reference block and again under the copyright line.

## Sample and method

The listening histories are a MyPersonality subset whose users also gave Last.fm names. Histories were queried through 28 November 2019. After matching tracks to Spotify audio features, and after a URI-propagation step, Table 1’s “Full” column is 1,470 users, 34,692,227 listening events, and 2,391,096 tracks. The text says that coverage is 49% of tracks and 71% of listening events. Users with fewer than 30 listening events were then dropped. Table 1’s “Refined” column is 1,346 users, 34,690,978 listening events, and 2,390,924 tracks. The conclusion repeats 1,346 users and nearly 35 million listening events.

For each user the profile aggregates every listening event, so a repeated track counts more than once. The statistics are the mean, the standard deviation, and the skewness. Mode is the percentage of tracks in minor. The coefficients are Spearman’s ρ, tested with a two-tailed t-test, and the p-values are adjusted by the false-discovery-rate method with a q-value of 5%. Section 5 says the printed coefficients are the significant results. The prose does not attach a p-value to each coefficient. The stars in Figure 1 were not read.

The paper’s five-factor list is “openness to experience, consciousness, extraversion, agreeableness, and neuroticism.” Section 5 uses the label “consciousness” for the factor in the conscientiousness position.

Spotify features named in section 4: acousticness, danceability, duration, energy, instrumentalness, liveness, loudness, speechiness, tempo, valence, mode, and popularity. Spectral centroid is not among them. No feature is named timbre.

## Live KEEP, section 5

The results prose calls the correlations low to moderate, with the strongest pattern on openness. The conclusion calls them weak to medium. The largest absolute coefficient printed in the prose is openness with loudness mean, ρ = −0.313.

Openness. Number of tracks ρ = 0.095. Popularity mean ρ = −0.133, skew ρ = 0.102. Standard deviations: acousticness 0.297, danceability 0.215, duration 0.205, energy 0.281, instrumentalness 0.182, loudness 0.269, valence 0.172. Acousticness mean ρ = 0.284, skew ρ = −0.281. Instrumentalness mean ρ = 0.186, skew ρ = −0.179. Loudness mean ρ = −0.313, skew ρ = 0.139. Energy mean ρ = −0.283, skew ρ = 0.263. Tempo mean ρ = −0.22, skew ρ = 0.086. Liveness mean ρ = −0.104, skew ρ = 0.147. Speechiness mean ρ = −0.079, skew ρ = 0.121. Duration mean ρ = 0.106, skew ρ = 0.149.

Consciousness, the paper’s label. Listening events ρ = −0.092. Tracks ρ = −0.097. Speechiness standard deviation ρ = −0.072. No mean tempo, energy, valence, loudness, or mode coefficient is printed for this factor.

Extraversion. Danceability mean ρ = 0.13. The paper prints the word “danceabiltiy” once in that clause. Valence mean ρ = 0.111, skew ρ = −0.115. Listening events ρ = −0.102. Tracks ρ = −0.091. Duration mean ρ = −0.074, standard deviation ρ = −0.072. Instrumentalness mean ρ = −0.079, standard deviation ρ = −0.079, skew ρ = 0.081. Energy standard deviation ρ = −0.076. Loudness standard deviation ρ = −0.09.

Agreeableness. Share of minor-mode tracks ρ = −0.107. The prose says this is the only trait correlated with mode. Acousticness mean ρ = 0.082, standard deviation ρ = 0.067, skew ρ = −0.083. Energy mean ρ = −0.076, skew ρ = 0.073. Duration mean ρ = −0.07. Instrumentalness mean ρ = −0.078, skew ρ = 0.081. Speechiness mean ρ = −0.074. Liveness mean ρ = −0.096, skew ρ = 0.079. Listening events ρ = −0.071. Tracks ρ = −0.074. Duration standard deviation ρ = −0.07. Liveness standard deviation ρ = −0.085.

Neuroticism. Danceability mean ρ = −0.073, skew ρ = 0.069. Listening events ρ = 0.079. Tracks ρ = 0.067.

## What is not a result

`DROP`: treating the conclusion’s example as a measured neuroticism coefficient. The conclusion says highly acoustic tracks may be recommended to people high on openness and agreeableness “but not to highly neurotic users.” Section 5 prints acousticness coefficients for openness and agreeableness. It does not print a neuroticism–acousticness coefficient.

`DROP`: a spectral-centroid or timbre coefficient. Those names are not in the feature list, and section 5 does not print one.

These are rank correlations of an aggregated listening profile with a trait score. They are not Pearson correlations, and they are not a trait score for one library. See [[limits-of-individual-inference]].

## Links

[[audio-features]] [[limits-of-individual-inference]] [[spotify]]
