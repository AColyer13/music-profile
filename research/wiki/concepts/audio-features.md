# Audio features

Answers brief question 3. Wiki status: definitions `KEEP`. Person-level coefficients for tempo, mode, energy, loudness, and Spotify valence are `KEEP` from the 2020 and 2021 papers. The earlier blanket drop is `SUPERSEDED` below. Spectral centroid and timbre stay `DROP`.

[[spotify-web-api-2024-11-27]] defines energy, loudness, mode, tempo, and valence on a reference page marked Deprecated. The 27 November 2024 developer post says new Web API use cases cannot use Audio Features or Audio Analysis. The reference does not define spectral centroid, and it does not report a correlation with any personality trait.

[[anderson-2021-spotify]] says the largest correlations, apart from age and gender, were for mood and genre, and that the full Pearson tables are in the supplement. Those supplemental tables were not in the opened PDF. Intact positive clauses include Openness with Folk, r = .154. That is a genre share, not a tempo or valence coefficient.

[[rentfrow-goldberg-levitin-2011]] Study 4 correlates perceived attributes with excerpt factor loadings (table note N = 146 excerpts). It is not a person-level trait model. [[rentfrow-gosling-2003]] describes dimensions with tempo and emotion in Study 5’s judge ratings. Those ratings describe the music, and the kept personality results are genre-dimension correlations, not feature coefficients.

[[greenberg-2016-song-is-you]] Table A1 is a different valence: a perceived-attribute dimension, not Spotify’s valence field. Printed correlations of preference for that dimension are Neuroticism −.06, Extraversion −.01, Openness .04, Agreeableness −.02, and Conscientiousness .00, at N = 9,454 for the domains. Those are `KEEP` as printed. They are not Spotify audio-feature coefficients.

`SUPERSEDED` for tempo, mode, energy, loudness, and Spotify’s valence field. The wording that this replaces was: “`DROP`: a known effect size, from the opened papers, for tempo, mode, energy, loudness, spectral centroid, or Spotify’s valence field predicting a Big Five trait. No such coefficient was in the opened text. The perceived-valence coefficients above do not fill that gap.”

`DROP`, still: a spectral-centroid coefficient, and a coefficient named timbre. The two papers below do not print one. The 2016 perceived-valence cells above remain a different measure.

`KEEP` from [[melchiorre-schedl-2020]], section 5, Spearman ρ on aggregated Last.fm histories, refined N = 1,346. Openness with loudness mean ρ = −0.313, energy mean ρ = −0.283, tempo mean ρ = −0.22. Extraversion with valence mean ρ = 0.111. Agreeableness with the share of minor-mode tracks ρ = −0.107, and the prose says mode correlates with that trait only. The full printed set is on that page. These are rank correlations, not Pearson r.

`KEEP` from [[flannery-woolhouse-2021]], results section, N = 90, liking of piano excerpts. Fast tempo was preferred to slow, ηp2 = .025, and major to minor, ηp2 = .008, as main effects. Personality interactions with tempo, mode, register, and dynamics are significant and small; the largest printed interaction ηp2 is .004. Dynamics here is MIDI velocity with intensity held constant, not Spotify loudness. The results section does not test energy, Spotify valence, spectral centroid, or timbre. Two discussion sentences that reverse the openness and tempo results are `DROP` on that page.

Listener mood, as a state predicted by one of these features, still has no kept coefficient. Spotify valence in the 2020 paper is a property of the track.

Librosa’s documentation was requested and the `latest` spectral-centroid URL returned HTTP 404. On 2026-11-17 the `main` spectral-centroid URL returned HTTP 404 as well. No function signature is kept.

## Links

[[spotify-web-api-2024-11-27]] [[anderson-2021-spotify]] [[greenberg-2016-song-is-you]] [[melchiorre-schedl-2020]] [[flannery-woolhouse-2021]] [[rentfrow-goldberg-levitin-2011]] [[rentfrow-gosling-2003]] [[adam-library-intake]]
