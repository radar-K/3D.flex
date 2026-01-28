"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense, useState } from "react"
import { LearningCube } from "./learning-cube"
import { TheorySpheres, THEORIES } from "./theory-spheres"
import { AxisLabels } from "./axis-labels"
import { InfoPanel } from "./info-panel"
import type { TheoryInfo } from "./types"

export function LearningUniverseScene() {
  const [selectedTheoryId, setSelectedTheoryId] = useState<string | null>("klassisk")
  
  const selectedTheory = THEORIES.find(t => t.id === selectedTheoryId) || null

  const handleNavClick = (theoryId: string) => {
    setSelectedTheoryId(prev => prev === theoryId ? null : theoryId)
  }

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #49232f 0%, #1f1e29 100%)"
      }}
    >
      {/* Left full-height panel for text content */}
      <aside
        className="absolute inset-y-0 left-0 w-[30rem] bg-black/35 backdrop-blur-md border-r border-white/10 shadow-2xl z-20 px-6 py-8 overflow-y-auto custom-scroll"
      >
        <div className="space-y-4 text-base text-white/90 leading-relaxed">
          <p>
            Behaviorismen har historiskt dominerat skolans praktik genom sitt fokus på mätbara beteendeförändringar som kan dokumenteras. Ur ett strategiskt perspektiv har detta möjliggjort en hög grad av kontroll, men priset har ofta varit en reduktionistisk syn på eleven (Säljö, s. 36, 43).
          </p>
          <p>
            Att förstå elevens lärande som en isolerad och tekniskt avgränsad process innebär att komplexa mänskliga erfarenheter bryts ned till mätbara delar, snarare än att ses som en helhetsprocess. Lärandet kan därmed inte reduceras till metodval, utan måste förstås i relation till vilken typ av förändring som eftersträvas. Medan vissa teorier möjliggör effektiv färdighetsträning, kräver djupare personlig och existentiell förändring andra pedagogiska och relationella villkor. För att kunna tala om lärande och organisera undervisning måste lärande göras gripbart. I detta avseende fångar behaviorismen en viktig poäng genom sitt fokus på konkretisering och mätbarhet. Utan en viss grad av reifiering blir lärande svårhanterligt i pedagogisk praktik. Problematiken uppstår när en modell tas för given som dominerande, och lärande börjar behandlas som om det vore ett ting. När begreppen inte längre förstås som analytiska verktyg, utan i stället tas för verkligheten själv, riskerar modellerna att ersätta den komplexa lärandeprocess de är avsedda att belysa.
          </p>
          <p>
            Mads Hermansens teoretiska ramverk, Lärandets universum, utgör en tredimensionell karta avsedd att systematisera och integrera olika lärandeteorier i en gemensam modell. Syftet med modellen är att skapa en överblick över lärandets mångfald genom att placera olika pedagogiska och psykologiska perspektiv i ett 3 dimensionellt fält definierat av tre axlar: horisonten (teoriernas filosofiska värdegrund och emotionella förankring), djupet (huruvida lärandet är mekaniskt, dynamiskt eller dialektiskt) och vertikaliteten (reflektionsnivåer från 0 till 4) (Hermansen, s. 126).
          </p>
          <p>
            Det är inte en utvecklingsstegen där det ena ersätter det andra, utan ett spänningsfält.
          </p>
          <p>
            Horisont sträcker sig över ett spektrum där olika typer av lärande kan identifieras utifrån deras grundläggande värdegrund. I stället för att betrakta modellen som en linjär utvecklingsstegen där en nivå ersätter en annan, bör horisonten förstås som ett dynamiskt spänningsfält. Genom att röra sig längs denna axel tvingas analytikern konfronteras med den fundamentala frågan: vilken människosyn, kunskapssyn och emotionell logik aktiveras när vi talar om lärande på detta sätt?
          </p>
          <p>
            Den horisontella rörelse visar han hur människosynen förskjuts från att betrakta individen som ett objekt för yttre påverkan och betingning till att se henne som ett aktivt subjekt som äger sitt eget läroprojekt. Samtidigt förändras kunskapssynen från en tanke om linjär överföring och memorering av färdigpackad information till en syn där kunskap uppstår genom deltagande i sociala praktiker och gemensamma semantiska undersökningar. Denna utveckling innebär även en förändrad emotionell logik, där den mekaniska polen nästan helt saknar emotionella aspekter och fokuserar på yttre kontroll, betonar den existentiella polen ett lärande som vilar på personlig mening och en genomgripande transformation av individens identitet.
          </p>
          <p>
            Lärandets djup (Z-axeln) utgör en kvalitativ dimension som beskriver karaktären på själva utbytet i läroprocessen, Z-axeln mäter hur djupt och transformativt mötet mellan subjektet och objektet är, och delas in i tre nivåer: Mekaniskt lärande fokuserar på styrning, dynamiskt lärande på individens inre processer, medan dialektiskt lärande betonar relation, kontext och ömsesidig förändring.
          </p>
          <p>
            Inom Hermansens ramverk utgör verksamhetsteorin en tydlig brytpunkt. Här förstås lärande inte längre som en process som enbart sker i individen, utan som något som uppstår i samspel mellan individ, aktivitet, redskap och social kontext. Denna förskjutning markerar övergången från ett dynamiskt till ett dialektiskt lärandebegrepp, där lärande innebär ömsesidig förändring av både subjekt och omvärld.
          </p>
          <p>
            Lärandets vertikalitet (Y-axeln) bygger på fem kvalitativt skilda nivåer, från 0 till 4, och utgör en dimension som anger graden av reflektion i lärandeprocessen. nivå 0 existerar ingen reflektion över själva lärandet. Individen reagerar direkt på stimuli och frågor besvaras med enkla rätt eller fel, då de givna reglerna uppfattas som tillräckliga och tillfredsställande. I takt med att vertikaliteten ökar tillkommer reflektion över den egna lärprocessen, först i form av metalärande där individen blir medveten om hur hon lär, och därefter metareflektion där de egna tankemönstren och antagandena problematiseras. Den högsta nivån, nivå 4, innebär ett sällsynt överskridande där individen reflekterar över de grundläggande mönster som styr både tänkande och lärande, vilket möjliggör djupgående och transformativa förändringar.
          </p>
          <p>
            Olika teorier belyser lärande ur skilda perspektiv och formar tillsammans ett mångdimensionellt sammanhang som verkar i samspel. Genom att använda dimensionerna kan vi reflektera över lärandets roll i olika situationer, samt positionera och granska teorins plats inom ramverket. Ett perspektiv som kritiskt utmanar hermanses ramverk, är det sociokulturella perspektivet som lyfter hur den rafierade processen är nödvändig men inte absolut. Hermansen erkänner modellens svaghet blottläggs när det gäller att hantera teorier som ligger i gränslandet mellan olika nivåer och axlar.
          </p>
          <p>
            Det sociokulturella bör inte betraktas som en enhetlig teori, utan som ett paraplybegrepp för ett antal närbesläktade teorier om människans lärande. Gemensamt för dessa är deras rötter i Lev Vygotskijs arbeten, vilka syftade till att överskrida dualismen mellan tänkandet och den materiella världen. I stället för att se kunskap som något som enbart existerar i individens medvetande, förstås tänkande, handling, språk och materiella redskap som en oskiljaktig helhet.
          </p>
          <p>
            Här blir begreppet artefakter centralt. Enligt Säljö inkapslar artefakter mänsklig kunskap och erfarenhet, vilket innebär att individen genom användningen av dem får tillgång till kollektiva erfarenheter utan att behöva återskapa dessa från grunden. När Vygotskij talar om tecken, symboler, räknesystem, texter och minnestekniker avser han så kallade psykologiska artefakter, det vill säga kulturella redskap för tänkande. Dessa möjliggör ett lärande som sträcker sig bortom individens biologiska minneskapacitet och därmed gör avancerat och abstrakt tänkande möjligt.
          </p>
          <p>
            Ur Hermansens perspektiv kan artefakter förstås som en förmedlande länk mellan horisonten och djupdimensionen. De konkretiserar hur lärande inte enbart är en intern process (dynamiskt lärande) eller en mekanisk respons, utan ofta ett dialektiskt samspel mellan individ, redskap och kontext. Artefakter bidrar till att fördjupa mötet mellan subjekt och objekt genom att bära kulturellt immanent kunskap som individen kan ta i bruk. Samtidigt synliggör artefakt begreppet också en begränsning i Hermansens ramverk. Även om modellen erkänner behovet av reifiering för att göra lärande hanterbart, tenderar den att analysera lärande genom relativt fasta positioner längs axlarna. Sociokulturell teori problematiserar detta genom att visa hur lärande ofta är flytande, distribuerat och situerat, och därmed svårt att entydigt placera på en specifik nivå eller axel.
          </p>
          <p>
            Sammantaget erbjuder Hermansens ramverk ett kraftfullt analytiskt redskap för att strukturera och jämföra lärandeteorier, men det sociokulturella perspektivet påminner om att lärande inte fullt ut kan reduceras till positioner i en modell. Artefakter visar hur reifiering är praktiskt nödvändig för undervisning och organisering av lärande, men aldrig ontologiskt absolut. Därmed bidrar det sociokulturella perspektivet inte till att avvisa Hermansens modell, utan till att fördjupa och nyansera dess användning.
          </p>
          <p>
            <strong>Diskussion</strong>
          </p>
          <p>
            En central insikt i Hermansens ramverk är betydelsen av att pedagogen är medveten om i vilken dimension av lärande hen verkar. Pedagogisk intuition är inte slumpmässig, utan vilar på underliggande antaganden om lärandets riktning och syfte, och ett uttryck för hur pedagogen förstår lärandets riktning inom olika dimensioner. När pedagogen förstår om undervisningen främst befinner sig på en mekanisk, dynamisk eller dialektisk nivå blir det möjligt att tolka både elevers reaktioner och det egna handlandet mer nyanserat. En sådan medvetenhet minskar risken för att pedagogiska metoder används oreflekterat eller i fel sammanhang, och skapar i stället förutsättningar för ett mer medvetet och situations anpassat lärande.
          </p>
          <p>
            Medvetenhet om vilken lärandedimension som aktiveras innebär också ett etiskt ansvar. Olika dimensioner ger pedagogen olika grader av tolkningsföreträde och kontroll över lärprocessen. Att använda mekaniska strategier där elever befinner sig i en identitets- eller meningsskapande process riskerar att leda till missförstånd och motstånd. En reflekterad pedagogisk praktik förutsätter därför inte bara metodkunskap, utan även förmågan att avgöra när och varför ett visst sätt att förstå lärande är legitimt.
          </p>
          <p>
            <strong>Källförteckning</strong>
          </p>
          <p>
            Jakobsson, A. (2012). Sociokulturella perspektiv på lärande och utveckling: Lärande som begreppsmässig precisering och koordinering. Pedagogisk Forskning i Sverige, 17(3–4), 152–170
          </p>
          <p>
            Hermansen, M. (2000). Lärandets universum. Studentlitteratur.
          </p>
          <p>
            Säljö, R. (2022). Lärande: En introduktion till perspektiv och metaforer (2. uppl.). Gleerups.
          </p>
        </div>
      </aside>

      <Canvas
        camera={{ position: [9, 7, 9], fov: 48 }}
        className="absolute inset-y-0 right-0 w-[calc(100%-30rem)] h-full"
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => gl.setClearAlpha(0)}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[8, 10, 6]} intensity={1.1} color="#cfe4ff" />
          <pointLight position={[-10, 6, -6]} intensity={0.8} color="#7aa2ff" />
          <pointLight position={[6, -6, 8]} intensity={0.6} color="#16ffc6" />
          <hemisphereLight args={["#e0edff", "#1a1020", 0.45]} />
          
          <LearningCube />
          <TheorySpheres activeTheoryId={selectedTheoryId} />
          <AxisLabels />
          
          <Environment preset="night" />
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={6}
            maxDistance={25}
            autoRotate={!selectedTheoryId}
            autoRotateSpeed={0.3}
          />
        </Suspense>
      </Canvas>
      
      <InfoPanel 
        theory={selectedTheory} 
        isSelected={!!selectedTheory}
        onClose={() => setSelectedTheoryId(null)}
      />
      
      {/* Interactive navbar */}
      <nav className="absolute bottom-8 left-[31rem] right-6 z-30 flex flex-nowrap justify-end gap-2 px-4 translate-x-0">
        {THEORIES.map((theory) => (
          <NavButton
            key={theory.id}
            theory={theory}
            isActive={selectedTheoryId === theory.id}
            onClick={() => handleNavClick(theory.id)}
          />
        ))}
      </nav>

      {/* Instructions overlay when nothing selected */}
      {!selectedTheoryId && (
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-center">
          <p className="text-muted-foreground text-sm animate-pulse">
            Klicka på en teori nedan
          </p>
        </div>
      )}
    </div>
  )
}

interface NavButtonProps {
  theory: TheoryInfo
  isActive: boolean
  onClick: () => void
}

function NavButton({ theory, isActive, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full border transition-all duration-300 cursor-pointer"
      style={{
        backgroundColor: isActive ? `${theory.color}30` : "rgba(20, 20, 30, 0.8)",
        borderColor: isActive ? theory.color : "rgba(255, 255, 255, 0.1)",
        boxShadow: isActive ? `0 0 20px ${theory.color}50, 0 0 40px ${theory.color}20` : "none",
      }}
    >
      {/* Glowing dot */}
      <span
        className="relative w-3 h-3 rounded-full transition-all duration-300"
        style={{
          backgroundColor: theory.color,
          boxShadow: isActive 
            ? `0 0 10px ${theory.color}, 0 0 20px ${theory.color}, 0 0 30px ${theory.color}` 
            : `0 0 4px ${theory.color}`,
        }}
      >
        {isActive && (
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ backgroundColor: theory.color, opacity: 0.4 }}
          />
        )}
      </span>
      
      <span 
        className="text-xs font-medium transition-colors duration-300 whitespace-nowrap"
        style={{ color: isActive ? "#fff" : "rgba(255, 255, 255, 0.7)" }}
      >
        {theory.name}
      </span>
    </button>
  )
}
