# Anderson and colleagues 2021

Wiki status: `KEEP` for the sample and the out-of-sample prediction correlations that match in both opened PDFs. A previous drop, made only because the PDFs were not in `raw/`, is withdrawn.

## What was opened

Two PDF conversions of the same article, opened 2026-11-11. The figures below appear in both.

- <https://gwern.net/doc/psychology/personality/conscientiousness/2020-anderson.pdf>
- <https://www.musicbusinessworldwide.com/files/2020/10/Linking-Music-Listening-on-Spotify-and-Personality.pdf>

A Bar-Ilan University record, opened the same day, gives the publication line: Social Psychological and Personality Science, volume 12, issue 4, pages 561–572, published May 2021, DOI <https://doi.org/10.1177/1948550620923228>. The PDFs’ copyright line says The Author(s) 2020. Authors on the PDF: Ian Anderson, Santiago Gil, Clay Gibson, Scott Wolf, Will Shapiro, Oguz Semerci, and David M. Greenberg.

## Sample, in the methods prose

Final sample: 5,808 Spotify users in the United States, 18–75 years old, active in the prior 30 days. The conversion reads 54% male, median age 26. Users with no response variance or no recent streaming were removed. They produced over 17.6 million streams in three months. A stream is a song played at least 30 seconds. The abstract also says over 662,000 hours. Ethical approval: Spotify’s internal review board. Personality: the text later discusses the Big Five. The opened results prose does not restate the inventory’s item count in the sentences that were read.

The models use 211 mood, genre, demographic, and behavioral metrics. Reported correlations are 10-fold out-of-sample correlations between predicted and actual trait scores, not zero-order correlations of one feature with a trait.

## Prediction results that match in both conversions

Root-mean-square error, mean across 10 folds: Extraversion .811, Emotional Stability .777, Agreeableness .621, Conscientiousness .618, Openness .530. These are errors, not correlations. The prose calls the prediction moderate to high.

Table 1 correlations of predicted with actual scores, prose range .262 to .374. The table header order is Openness, Conscientiousness, Extraversion, Agreeableness, Emotional Stability. The cells read:

- Openness .309, 95% CI [.285, .332]
- Conscientiousness .363, 95% CI [.340, .385]
- Extraversion .294, 95% CI [.270, .317]
- Agreeableness .262, 95% CI [.238, .286]
- Emotional Stability .374, 95% CI [.351, .396]

The prose says Emotional Stability and Conscientiousness were the most predictable, rs = .374 and .363, and that age and gender improve those two because the traits are related to age and gender.

Genre and mood correlations in the same section have damaged signs in the conversion. Several intervals that the prose calls negative are missing a minus. Those coefficients are not copied here. Positive clauses that are intact include Openness with Atmospheric r = .139, Folk r = .154, Reggae r = .085, and Afropop r = .112, each with a confidence interval in the text.

## Gate

`KEEP`: final sample 5,808; over 17.6 million streams of at least 30 seconds in three months; abstract figure of over 662,000 hours; Table 1 out-of-sample correlations Openness .309, Conscientiousness .363, Extraversion .294, Agreeableness .262, Emotional Stability .374, with the confidence intervals printed in that table. These are correlations of predicted with actual scores, not zero-order feature correlations. The prose says Emotional Stability and Conscientiousness, .374 and .363, are the most predictable and that age and gender improve them. Publication line `KEEP` from the opened Bar-Ilan record: May 2021, volume 12, issue 4, pages 561–572, DOI 10.1177/1948550620923228. The PDFs’ copyright line says 2020.

`KEEP` as what this paper says: it quotes Schäfer and Mehlhorn (2017) that personality effects are small and “barely account for individual differences in musical preferences.” The abstract is now opened on [[schafer-mehlhorn-2017]]. The six coefficients named only as “6 of 30” are still not in that abstract.

`DROP`: genre and mood coefficients the prose calls negative. Several of those intervals are missing a minus in the conversion. Positive clauses that are intact, including Openness with Folk r = .154, stay in the notes above and are `KEEP`.

A correlation of .374 does not license a trait score for one listener. That limit is on [[limits-of-individual-inference]].

## Links

[[spotify]] [[large-sample-listening-and-personality]] [[nave-2018-preferences]]
