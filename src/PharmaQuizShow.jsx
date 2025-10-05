import React, { useEffect, useState } from "react";

// Pharma Quiz Show – Modes: Note/10, Expert, Entraînement thématique (sans chrono, sans battle)
// Passage manuel via "Suivant", récapitulatif détaillé avec solution visible

const DATA = [
  {
    family: "Antalgiques",
    items: [
      { dci: "Paracétamol", brands: ["Doliprane", "Dafalgan", "Efferalgan"] },
      { dci: "Tramadol", brands: ["Contramal", "Topalgic", "Zamudol"] },
      { dci: "Sulfate de morphine", brands: ["Skenan", "Actiskenan", "Moscontin"] },
      { dci: "Chlorhydrate d’oxycodone", brands: ["Oxycontin"] },
      { dci: "Fentanyl", brands: ["Durogésic"] },
      { dci: "Paracétamol + Codéine", brands: ["Dafalgan codéiné", "Lindilane", "Klipal"] },
      { dci: "Paracétamol + Opium", brands: ["Izalgi", "Lamaline"] },
      { dci: "Paracétamol + Tramadol", brands: ["Ixprim"] }
    ]
  },
  {
    family: "Anti-inflammatoires",
    items: [
      { dci: "Acide Acétylsalicylique (AAS)", brands: ["Aspégic", "Kardégic", "Résitune"] },
      { dci: "Ibuprofène", brands: ["Advil", "Antarene", "Spifen", "Nurofen"] },
      { dci: "Kétoprofène", brands: ["Profenid", "Ketum", "Toprec"] },
      { dci: "Diclofénac", brands: ["Voltarène", "Flector"] },
      { dci: "Acide niflumique", brands: ["Nifluril"] },
      { dci: "Acide méfénamique", brands: ["Ponstyl"] },
      { dci: "Flurbiprofène", brands: ["Antadys", "Cebutid"] },
      { dci: "Naproxène", brands: ["Apranax", "Naprosyne"] }
    ]
  },
  {
    family: "Antihistaminiques",
    items: [
      { dci: "Loratadine", brands: ["Aerius", "Clarytine"] },
      { dci: "Cetirizine", brands: ["Xyzall", "Humex", "Reactine", "Zyrtec"] },
      { dci: "Dexchlorphéniramine", brands: ["Polaramine"] },
      { dci: "Méquitazine", brands: ["Primalan"] },
      { dci: "Hydroxyzine", brands: ["Atarax"] }
    ]
  },
  {
    family: "Anticoagulants",
    items: [
      { dci: "Fluindione", brands: ["Préviscan"] },
      { dci: "Apixaban", brands: ["Eliquis"] },
      { dci: "Rivaroxaban", brands: ["Xarelto"] },
      { dci: "Dabigatran", brands: ["Pradaxa"] }
    ]
  },
  {
    family: "Antiagrégants plaquettaires",
    items: [
      { dci: "Acide Acétylsalicylique (AAS)", brands: ["Aspégic", "Kardégic", "Résitune"] },
      { dci: "Clopidogrel", brands: ["Plavix"] },
      { dci: "Prasugrel", brands: ["Efient"] },
      { dci: "Tacigrélor", brands: ["Brilique"] },
      { dci: "Clopidogrel + AAS", brands: ["Duoplavin"] }
    ]
  },
  {
    family: "Antihypertenseurs",
    items: [
      { dci: "Nébivolol", brands: ["Nébilox", "Temerit"] },
      { dci: "Bisoprolol", brands: ["Detensiel", "Cardensiel"] },
      { dci: "Lercanidipine", brands: ["Lerpan", "Zanidip"] },
      { dci: "Nicardipine", brands: ["Loxen"] },
      { dci: "Périndopril", brands: ["Coversyl"] },
      { dci: "Irbésartan", brands: ["Aprovel"] },
      { dci: "Losartan", brands: ["Cozaar"] },
      { dci: "Candésartan", brands: ["Atacand", "Kenzen"] }
    ]
  },
  {
    family: "Associations d’antihypertenseurs",
    items: [
      { dci: "Irbésartan + Hydrochlorothiazide", brands: ["Coaprovel"] },
      { dci: "Candésartan + Hydrochlorothiazide", brands: ["Cokenzen", "Hytacand"] },
      { dci: "Valsartan + Hydrochlorothiazide", brands: ["Cotareg"] },
      { dci: "Vérapamil + Hydrochlorothiazide", brands: ["Tarka"] },
      { dci: "Périndopril + Indapamide", brands: ["Bipreterax"] },
      { dci: "Périndopril + Amlodipine", brands: ["Coveram"] },
      { dci: "Périndopril + Bisoprolol", brands: ["Cosimprel"] },
      { dci: "Bisoprolol + Hydrochlorothiazide", brands: ["Lodoz"] }
    ]
  },
  {
    family: "Angine de poitrine",
    items: [
      { dci: "Isosorbide", brands: ["Isocard"] },
      { dci: "Trinitrine", brands: ["Natispray", "Lenitral"] },
      { dci: "Nicorandil", brands: ["Ikorel"] },
      { dci: "Trinitrine (patch)", brands: ["Discotrine", "Nitriderm"] }
    ]
  },
  {
    family: "Antiarythmiques",
    items: [
      { dci: "Flécaïne", brands: ["Flécaïne"] },
      { dci: "Propafénone", brands: ["Rythmol"] },
      { dci: "Acébutolol", brands: ["Sectral"] },
      { dci: "Aténolol", brands: ["Ténormine"] },
      { dci: "Sotalol", brands: ["Sotalex"] },
      { dci: "Amiodarone", brands: ["Cordarone"] },
      { dci: "Vérapamil", brands: ["Isoptine"] }
    ]
  },
  {
    family: "Hypocholestérolémiants",
    items: [
      { dci: "Atorvastatine", brands: ["Tahor"] },
      { dci: "Rosuvastatine", brands: ["Crestor"] },
      { dci: "Simvastatine", brands: ["Zocor"] },
      { dci: "Fénofibrate", brands: ["Lipanthyl"] },
      { dci: "Ezétimibe", brands: ["Ezétrol"] },
      { dci: "Ezétimibe + Atorvastatine", brands: ["Liptruzet"] },
      { dci: "Ezétimibe + Rosuvastatine", brands: ["Liporosa"] },
      { dci: "Ezétimibe + Simvastatine", brands: ["Inegy"] }
    ]
  },
  {
    family: "Antidiabétiques",
    items: [
      { dci: "Insuline lente", brands: ["Lantus"] },
      { dci: "Insuline intermédiaire", brands: ["Insulatard"] },
      { dci: "Insuline rapide", brands: ["Actrapid", "Novorapid"] },
      { dci: "Metformine", brands: ["Glucophage"] },
      { dci: "Glicazide", brands: ["Diamicron"] },
      { dci: "Répaglinide", brands: ["Novonorm"] },
      { dci: "Sitagliptine", brands: ["Januvia"] },
      { dci: "Sémaglutide", brands: ["Ozempic"] }
    ]
  },
  {
    family: "Antiépileptiques",
    items: [
      { dci: "Acide Valproïque", brands: ["Dépakine", "Dépakote"] },
      { dci: "Lévétiracétam", brands: ["Kepra"] },
      { dci: "Carbazépine", brands: ["Tegretol"] },
      { dci: "Clonazépam", brands: ["Rivotril"] },
      { dci: "Diazépam", brands: ["Valium"] },
      { dci: "Prégabaline", brands: ["Lyrica"] },
      { dci: "Topiramate", brands: ["Epitomax"] }
    ]
  },
  {
    family: "Anxiolytiques",
    items: [
      { dci: "Alprazolam", brands: ["Xanax"] },
      { dci: "Bromazépam", brands: ["Lexomil"] },
      { dci: "Lorazépam", brands: ["Temesta"] },
      { dci: "Oxazépam", brands: ["Seresta"] },
      { dci: "Diazépam", brands: ["Valium"] },
      { dci: "Clobazam", brands: ["Urbanyl"] }
    ]
  },
  {
    family: "Antidépresseurs",
    items: [
      { dci: "Citalopram", brands: ["Seroplex", "Seropram"] },
      { dci: "Venlafaxine", brands: ["Effexor"] },
      { dci: "Sertraline", brands: ["Zoloft"] },
      { dci: "Paroxetine", brands: ["Deroxat"] },
      { dci: "Fluoxétine", brands: ["Prozac"] },
      { dci: "Amitriptyline", brands: ["Laroxyl", "Elavil"] },
      { dci: "Clomipramine", brands: ["Anafranil"] },
      { dci: "Dosulépine", brands: ["Prothiaden"] }
    ]
  }
];

// Helpers
const normalize = (s) => (s || "").toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
const unique = (arr) => Array.from(new Set(arr));

const buildLists = (data) => {
  const dciList = [], brandList = [], familyList = [];
  data.forEach((f) => {
    familyList.push(f.family);
    f.items.forEach((i) => {
      dciList.push({ ...i, family: f.family });
      i.brands.forEach((b) => brandList.push({ brand: b, dci: i.dci, family: f.family }));
    });
  });
  return { dciList, brandList, familyList };
};

const { dciList, brandList, familyList } = buildLists(DATA);

const buildListsFromFamilies = (families) => {
  if (!families || families.length === 0) return { dciList, brandList, familyList };
  const filteredData = DATA.filter((f) => families.includes(f.family));
  return buildLists(filteredData);
};

function fillUniqueChoices(correct, wrongPool, size = 4) {
  const choices = [correct];
  const pool = shuffle(unique(wrongPool.filter((x) => normalize(x) !== normalize(correct))));
  for (const c of pool) { if (choices.length >= size) break; if (!choices.some((v) => normalize(v) === normalize(c))) choices.push(c); }
  if (choices.length < size) {
    const backfill = shuffle(unique([ ...dciList.map((d) => d.dci), ...brandList.map((b) => b.brand) ]));
    for (const c of backfill) { if (choices.length >= size) break; if (!choices.some((v) => normalize(v) === normalize(c)) && normalize(c) !== normalize(correct)) choices.push(c); }
  }
  return shuffle(choices.slice(0, size));
}

const genQuestionWith = (lists) => {
  const { dciList: DL, brandList: BL, familyList: FL } = lists;
  const type = Math.floor(Math.random() * 3);
  if (type === 0) {
    const fam = pick(FL);
    const candidates = DL.filter((d) => d.family === fam);
    const correct = pick(candidates).dci;
    const wrongPool = DL.map((d) => d.dci);
    const choices = fillUniqueChoices(correct, wrongPool);
    return { type: "family->dci", prompt: `Famille « ${fam} » → quelle DCI ?`, correct, choices, family: fam };
  }
  if (type === 1) {
    const d = pick(DL);
    const correct = pick(d.brands);
    const wrongPool = BL.map((b) => b.brand);
    const choices = fillUniqueChoices(correct, wrongPool);
    return { type: "dci->brand", prompt: `DCI « ${d.dci} » → quel nom commercial ?`, correct, choices, family: d.family };
  }
  const b = pick(BL);
  const correct = b.dci;
  const wrongPool = DL.map((d) => d.dci);
  const choices = fillUniqueChoices(correct, wrongPool);
  return { type: "brand->dci", prompt: `Nom commercial « ${b.brand} » → quelle DCI ?`, correct, choices, family: b.family };
};

const genQuiz = (n = 10, listsOverride = null) => {
  const lists = listsOverride || { dciList, brandList, familyList };
  return Array.from({ length: n }, () => genQuestionWith(lists));
};

const AnimStyles = () => (
  <style>{`
    @keyframes pop { 0%{transform:scale(1)} 50%{transform:scale(1.05)} 100%{transform:scale(1)} }
    .animate-pop { animation: pop 300ms ease-in-out; }
    @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-4px)} 75%{transform:translateX(4px)} }
    .animate-shake { animation: shake 300ms ease-in-out; }
  `}</style>
);

export default function PharmaQuizShow() {
  const [mode, setMode] = useState(null); // null | note10 | expert | thema-setup | thema
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Thématique
  const [selectedFamilies, setSelectedFamilies] = useState([]);
  const [themaLists, setThemaLists] = useState(null);

  useEffect(() => {
    if (!mode) return;
    if (mode === "thema-setup") return;
    const lists = mode === "thema" ? (themaLists || buildListsFromFamilies(selectedFamilies)) : null;
    startQuiz(10, lists);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const startQuiz = (count = 10, listsOverride = null) => {
    const qs = genQuiz(count, listsOverride);
    setQuestions(qs);
    setIdx(0);
    setAnswers([]);
    setSelected(null);
    setFeedback(null);
    setSubmitted(false);
  };

  const handleSubmit = () => {
    const q = questions[idx];
    if (!q) return;
    const toCheck = mode === "expert" ? (selected || "").trim() : selected;
    if (!toCheck) return;
    const isCorrect = normalize(toCheck) === normalize(q.correct);
    setFeedback(isCorrect ? "correct" : "wrong");
    setSubmitted(true);
    setAnswers((prev) => {
      const record = {
        prompt: q.prompt,
        family: q.family,
        choices: q.choices,
        solution: q.correct,
        selected: toCheck,
        isCorrect,
      };
      const copy = [...prev];
      copy[idx] = record;
      return copy;
    });
  };

  const goNext = () => {
    setFeedback(null);
    setSubmitted(false);
    setSelected(null);
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
    } else {
      setIdx(questions.length); // trigger finished view
    }
  };

  const score = answers.filter((a) => a?.isCorrect).length;
  const finished = idx >= questions.length;

  const toggleFamily = (fam) => setSelectedFamilies((prev) => (prev.includes(fam) ? prev.filter((f) => f !== fam) : [...prev, fam]));
  const startThema = () => {
    const fams = selectedFamilies.length ? selectedFamilies : familyList;
    const lists = buildListsFromFamilies(fams);
    setThemaLists(lists);
    setMode("thema");
  };

  const [showOnlyErrors, setShowOnlyErrors] = useState(false);

  if (!mode) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100 text-center p-6">
        <AnimStyles />
        <h1 className="text-4xl font-bold mb-4 text-blue-700 animate-pop">💊 Pharma Quiz Show</h1>
        <p className="text-slate-700 mb-8 max-w-md">Apprends les familles, DCI et noms commerciaux.</p>
        <div className="grid gap-3 w-full max-w-xs">
          <button onClick={() => setMode("note10")} className="px-4 py-3 bg-blue-600 text-white rounded-lg">Quiz classique (10 questions)</button>
          <button onClick={() => setMode("expert")} className="px-4 py-3 bg-purple-600 text-white rounded-lg">Mode Expert</button>
          <button onClick={() => setMode("thema-setup")} className="px-4 py-3 bg-emerald-600 text-white rounded-lg">Entraînement thématique</button>
        </div>
      </div>
    );
  }

  if (mode === "thema-setup") {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <AnimStyles />
        <div className="max-w-xl mx-auto">
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Entraînement thématique</h1>
            <button onClick={() => setMode(null)} className="text-sm underline">🏠 Retour menu</button>
          </header>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-medium mb-2">Choisis une ou plusieurs familles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {familyList.map((fam) => (
                <label key={fam} className="flex items-center gap-2 text-sm border rounded p-2">
                  <input type="checkbox" checked={selectedFamilies.includes(fam)} onChange={() => toggleFamily(fam)} />
                  <span>{fam}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setSelectedFamilies(familyList)} className="px-3 py-2 border rounded">Tout sélectionner</button>
              <button onClick={() => setSelectedFamilies([])} className="px-3 py-2 border rounded">Réinitialiser</button>
              <button onClick={startThema} className="ml-auto px-4 py-2 bg-emerald-600 text-white rounded">Commencer</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <AnimStyles />
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Pharma Quiz Show</h1>
          <button onClick={() => setMode(null)} className="text-sm underline">🏠 Retour menu</button>
        </header>

        {!finished ? (
          <div className={`bg-white p-4 rounded shadow ${feedback === "correct" ? "animate-pop ring-2 ring-green-400" : feedback === "wrong" ? "animate-shake ring-2 ring-red-400" : ""}`}>
            <div className="text-sm text-slate-600 mb-2">Question {idx + 1} / {questions.length}</div>
            <h2 className="text-lg font-medium mb-3">{questions[idx]?.prompt}</h2>

            {mode === "expert" ? (
              <input value={selected || ""} onChange={(e) => setSelected(e.target.value)} disabled={submitted} className="border rounded p-2 w-full mb-3" placeholder="Écris ta réponse ici" />
            ) : (
              <div className="grid gap-2 md:grid-cols-2">
                {(questions[idx]?.choices || []).map((c, i) => (
                  <button key={i} onClick={() => !submitted && setSelected(c)} disabled={submitted} className={`p-2 border rounded text-left ${selected === c ? 'bg-blue-100 border-blue-400' : 'bg-white hover:bg-slate-50'} ${submitted ? 'opacity-60 cursor-default' : ''}`}>{c}</button>
                ))}
              </div>
            )}

            {feedback && (
              <div className={`mt-3 text-sm ${feedback === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                {feedback === 'correct' ? '✅ Correct !' : '❌ Mauvaise réponse'}
                {feedback === 'wrong' && (<span className="ml-2">Réponse : <strong>{questions[idx]?.correct}</strong></span>)}
              </div>
            )}

            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-slate-600">Score : {score}</span>
              <div className="flex gap-2">
                {!submitted ? (
                  <button onClick={handleSubmit} className="px-3 py-2 bg-blue-600 text-white rounded">Valider</button>
                ) : (
                  <button onClick={goNext} className="px-3 py-2 bg-slate-800 text-white rounded">Suivant</button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-2">Récapitulatif</h2>
            <p className="text-slate-700">Score final : <strong>{score}</strong> / {questions.length} ({Math.round((score / questions.length) * 100) || 0}%)</p>

            <div className="mt-3 flex items-center gap-3 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={showOnlyErrors} onChange={(e)=>setShowOnlyErrors(e.target.checked)} />
                Voir uniquement les erreurs
              </label>
              <button onClick={() => setShowOnlyErrors(false)} className="px-2 py-1 border rounded">Tout</button>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b">
                    <th className="py-2 pr-2">#</th>
                    <th className="py-2 pr-2">Question</th>
                    <th className="py-2 pr-2">Ta réponse</th>
                    <th className="py-2 pr-2">Bonne réponse</th>
                    <th className="py-2 pr-2">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {(answers || [])
                    .map((a, i) => ({ ...a, _i: i }))
                    .filter((row) => showOnlyErrors ? !row.isCorrect : true)
                    .map((a, i) => (
                      <tr key={i} className="border-b align-top">
                        <td className="py-2 pr-2 text-slate-500">{a._i + 1}</td>
                        <td className="py-2 pr-2">{a.prompt}</td>
                        <td className="py-2 pr-2">{a.selected ?? <span className="text-slate-400">—</span>}</td>
                        <td className="py-2 pr-2 font-medium">{a.solution}</td>
                        <td className="py-2 pr-2">{a.isCorrect ? <span className="text-green-700">✓</span> : <span className="text-red-700">✗</span>}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex gap-2">
              <button onClick={() => startQuiz(10, mode === 'thema' ? themaLists : null)} className="px-4 py-2 bg-blue-600 text-white rounded">Rejouer</button>
              <button onClick={() => setMode(null)} className="px-4 py-2 border rounded">Retour menu</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
