/* Test yourself questions for "How does caffeine wake you up?" Steps are 1-based story steps. */
TestYourself.mount({lab:'BiochemLab',id:'caffeine',title:'Raider BiochemLab · How does caffeine wake you up?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'What builds up in your brain while you are awake and makes you feel sleepy?',choices:['Adenosine','Caffeine','Glucose','Oxygen'],answer:0,
  hint:'Step 2: what filled the receptors as the hours went by?',step:2,stepName:'adenosine',
  why:'Adenosine is left over as brain cells use ATP. It builds up while you’re awake and acts on its receptors to raise sleep pressure.'},
 {q:'Caffeine is called an adenosine receptor antagonist. What does that mean?',choices:['It sits in the receptor without switching it on, blocking adenosine','It switches the receptor on harder than adenosine','It destroys adenosine','It makes new receptors'],answer:0,
  hint:'Step 3: what happened to the seats when you drank the caffeine?',step:3,stepName:'the blocker',
  why:'An antagonist binds but does not activate. Caffeine fits because it shares adenosine’s double ring, so it takes seats adenosine would have used.'},
 {q:'You drink 160 mg of caffeine. With a 5-hour half-life, about how much is left 10 hours after it peaks?',answer:40,tol:1,unit:'mg',
  hint:v=>Math.abs(v-80)<1?'That is after one half-life. 10 hours is two.':'10 ÷ 5 = 2 half-lives: 160 × ½ × ½.',step:4,stepName:'half-life',
  why:'160 → 80 → 40 mg. Two half-lives leave one quarter.'},
 {q:'Using amount = dose × (½)^(hours ÷ 5), how much of a 200 mg drink is left after 7.5 hours? (nearest mg)',answer:71,tol:1.5,unit:'mg',
  hint:'7.5 ÷ 5 = 1.5 half-lives. Compute 0.5^1.5 ≈ 0.354.',step:4,stepName:'half-life',
  why:'200 × 0.5^1.5 ≈ 200 × 0.354 ≈ 71 mg.'},
 {q:'Why can someone who drinks caffeine every day feel worse (headache, tired) on a day they skip it?',choices:['Their brain made extra adenosine receptors, which all fill with adenosine without caffeine','Caffeine is a vitamin they now lack','Skipping caffeine creates new adenosine','The liver stops working'],answer:0,
  hint:'Step 5: what changed after 2 weeks of daily use?',step:5,stepName:'the crash',
  why:'Regular caffeine leads to more receptors (tolerance). Without caffeine blocking them, more adenosine signaling gets through: withdrawal.'}]});
