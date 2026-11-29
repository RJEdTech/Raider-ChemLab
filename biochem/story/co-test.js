/* Test yourself questions for "Why does carbon monoxide kill?" Steps are 1-based story steps. */
TestYourself.mount({lab:'BiochemLab',id:'co',title:'Raider BiochemLab · Why does carbon monoxide kill?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'How many O₂ molecules can one hemoglobin molecule carry?',answer:4,tol:0,unit:'O₂',
  hint:'Count the heme groups in step 2.',step:2,stepName:'hemoglobin',
  why:'Hemoglobin has four subunits, each with a heme and one iron atom that holds one O₂.'},
 {q:'Why can a small amount of CO in the air fill so many hemoglobin seats?',choices:['Hemoglobin grabs CO about 220 times harder than O₂, and lets it go slowly','CO is most of the air','CO destroys oxygen','CO is heavier than air'],answer:0,
  hint:'Step 3: what number made the difference?',step:3,stepName:'CO steals the seats',
  why:'Binding strength (affinity) can beat amount. Even a few parts per million of CO compete well against 21% oxygen over hours.'},
 {q:'Using COHb ÷ O₂Hb = 220 × CO ÷ O₂, with CO = 0.0001 (100 ppm) and O₂ = 0.135, what is the ratio COHb ÷ O₂Hb? (two decimals)',answer:.16,tol:.01,unit:'',
  hint:'220 × 0.0001 ÷ 0.135.',step:3,stepName:'CO steals the seats',
  why:'220 × 0.0001 = 0.022; 0.022 ÷ 0.135 ≈ 0.16. So about 16 CO seats for every 100 O₂ seats: roughly 14% COHb.'},
 {q:'Why does CO starve tissues of oxygen even more than the lost seats alone would suggest?',choices:['The remaining O₂ is held more tightly, so less is dropped off at tissues','CO speeds up the heart','CO turns O₂ into CO₂','Red blood cells burst'],answer:0,
  hint:'Step 4: the second bar.',step:4,stepName:'double trouble',
  why:'CO on one heme shifts the others to hold O₂ tighter (a left shift), so tissues receive less of what little O₂ is carried.'},
 {q:'A rescued person has 32% COHb. On a 100% oxygen mask with a 1.2-hour half-life, about what is it 2.4 hours later?',answer:8,tol:.5,unit:'%',
  hint:'2.4 ÷ 1.2 = 2 half-lives.',step:5,stepName:'rescue',
  why:'32 → 16 → 8%. Two half-lives leave one quarter.'}]});
