import { useEffect, useRef, useState, useCallback } from 'react';
import { Calendar, Clock, ArrowRight, ChevronLeft, X, Mail, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'introducing-the-wellness-script',
    title: 'Introducing The Wellness Script',
    excerpt: 'Why I started a podcast to cut through the noise in wellness — and what you can expect from every episode.',
    date: 'April 2026',
    readTime: '5 min read',
    category: 'Podcast',
    image: '/podcast-artwork.jpg',
    content: [
      "If you've spent any time online looking for health advice, you'll know what I mean when I say: it's loud out there. Everyone has an opinion. Everyone has a protocol. And most of it comes without a shred of evidence behind it.",
      "That's exactly why I created The Wellness Script.",
      "As a pharmacist, I've spent years fielding questions from people confused by the gap between what they read online and what the science actually says. \"Should I take this supplement?\" \"Is this diet actually good for me?\" \"My friend on Instagram said...\" The same patterns, over and over.",
      "The Wellness Script is my answer to that noise. A podcast built on one simple principle: every conversation is grounded in evidence, and every guest is a verified professional. No anecdotal advice dressed up as expertise. Just real professionals — GPs, clinical psychologists, registered dietitians, sports scientists, researchers — having honest conversations about the things that actually matter to your health.",
      "We cover five core pillars that I believe form the foundation of genuine wellness:",
      "Pharmacy & Medication — the truth about what works, drug interactions, and supplements worth your money. Mental Health — anxiety, stress, therapy, and the science behind what helps. Nutrition — evidence-based eating, debunking food myths, and practical advice. Fitness & Recovery — exercise science, injury prevention, and what the research really says. Holistic Wellness — sleep, gut health, hormones, and the connections between them all.",
      "Each episode is a conversation, not a lecture. I ask the questions you'd want to ask if you had thirty minutes with a leading expert. And because every guest has clinical credentials, you can trust that what you're hearing isn't just opinion — it's informed by years of training and practice.",
      "Season 2 is streaming now on Spotify, Apple Podcasts, and YouTube. If you've ever felt overwhelmed by wellness noise and wished someone would just give you the facts — clearly, kindly, and without the jargon — that's what we're here for.",
      "The Wellness Script. Truth in a noisy wellness world.",
    ],
  },
  {
    id: 'science-of-sleep-quality',
    title: 'The Science of Sleep Quality: Why Hours Don\'t Tell the Full Story',
    excerpt: 'You can sleep eight hours and still wake up exhausted. Here\'s what the research says about what actually determines whether your sleep restores you.',
    date: 'March 2026',
    readTime: '7 min read',
    category: 'Sleep',
    image: '/wellness-illustration.jpg',
    content: [
      "Eight hours. That\'s the number everyone fixates on. But as a pharmacist, I can tell you that some of the most exhausted people I meet are sleeping a full eight hours every night. The problem isn\'t duration. It\'s architecture.",
      "Sleep isn\'t one thing. It\'s a cycle.",
      "Your body moves through four distinct stages roughly every 90 minutes: three stages of non-REM sleep (progressing from light to deep) and one stage of REM sleep. Each stage does something different. Light sleep transitions you in. Deep sleep — also called slow-wave sleep — is where physical repair happens. Human growth hormone is released. Your immune system activates. Cellular damage from the day gets cleaned up. REM sleep handles the cognitive side: memory consolidation, emotional processing, creative problem-solving.",
      "When people say they slept eight hours but feel terrible, what\'s usually happening is they\'re getting plenty of light sleep but not enough deep or REM sleep. The total number looks fine. The quality underneath is compromised.",
      "So what disrupts sleep architecture? More than you\'d think.",
      "Alcohol is one of the biggest offenders. It\'s a sedative, so it helps you fall asleep — but it fragments your sleep cycles throughout the night. Research consistently shows that even moderate alcohol consumption reduces REM sleep by 20-30%. You\'re unconscious for eight hours, but your brain isn\'t getting the restoration it needs.",
      "Caffeine is more persistent than most people realise. It has a half-life of five to six hours in most adults. That means a coffee at 3pm still has roughly half its stimulant effect at 9pm. It doesn\'t just delay sleep onset — it reduces the amount of deep sleep you get even after you fall asleep. From a pharmacological perspective, caffeine works by blocking adenosine receptors, which are the very receptors your body uses to build sleep pressure throughout the day.",
      "Screen light before bed suppresses melatonin production. This is well-established. Blue light wavelengths from phones and laptops signal to your suprachiasmatic nucleus that it\'s still daytime. Your brain delays melatonin release, which shifts your entire sleep cycle later. Even 30 minutes of screen exposure before bed can reduce melatonin by over 50%.",
      "Room temperature matters more than comfort preference. Your core body temperature needs to drop by approximately 1-1.5 degrees Celsius to initiate and maintain sleep. Research suggests the optimal bedroom temperature is between 16-18\u00B0C. A room that feels cosy and warm at 22\u00B0C is actively working against your thermoregulatory sleep mechanisms.",
      "Cortisol timing is the hidden variable. In a healthy circadian rhythm, cortisol peaks in the morning (the cortisol awakening response) and gradually declines through the day. Chronic stress, irregular schedules, and late-night screen use can flatten or reverse this curve — meaning cortisol is elevated when it should be dropping, keeping your nervous system in a state of alertness when you\'re trying to wind down.",
      "Here\'s what the evidence supports for genuinely improving sleep quality: consistent wake times (even on weekends), natural light exposure within the first hour of waking, a 30-minute wind-down buffer with no screens, a cool dark room, and no caffeine after midday. None of this is exciting. All of it works.",
      "EPISODE_LINK:I explored this topic in depth with sleep coach Tom Coleman. Watch the full conversation: https://youtube.com/watch?v=u6BaUAfNcio",
    ],
  },
  {
    id: 'perimenopause-guide',
    title: 'Perimenopause: The Complete Guide to Understanding What\'s Happening to Your Body',
    excerpt: 'It can start in your late thirties. It affects nearly every system in your body. And most women have never been told what to expect.',
    date: 'March 2026',
    readTime: '8 min read',
    category: 'Women\'s Health',
    image: '/speaking.jpg',
    content: [
      "I want to start with a number. Thirty-four. That\'s the number of recognised symptoms of perimenopause. Not four. Not ten. Thirty-four. And most women I speak to — at the pharmacy counter, in my DMs, at events — can name maybe three.",
      "This isn\'t a personal failing. It\'s a systemic one.",
      "Perimenopause is the hormonal transition leading up to menopause — the point when your periods stop for 12 consecutive months. But here\'s what catches most women off guard: perimenopause can begin eight to ten years before menopause. For some women, that means symptoms start in their late thirties.",
      "What\'s happening hormonally is complex but important to understand. Your ovaries begin producing less consistent levels of oestrogen and progesterone. But \"less\" doesn\'t mean a steady decline. Oestrogen levels can spike dramatically before crashing — sometimes within the same week. This volatility is why symptoms feel so unpredictable. You\'re not imagining things. Your hormones are genuinely on a rollercoaster.",
      "Oestrogen receptors exist in nearly every tissue in your body. That\'s why the symptom list is so long and so varied. When oestrogen fluctuates, it doesn\'t just affect your reproductive system. It affects your brain (brain fog, mood changes, anxiety), your cardiovascular system (palpitations), your musculoskeletal system (joint pain, stiffness), your skin (dryness, collagen loss), your urinary tract (recurrent infections, urgency), your gut (bloating, changes in motility), and your metabolic system (weight redistribution, insulin sensitivity changes).",
      "Here are the symptoms that surprise women the most:",
      "Brain fog and word-finding difficulty — This isn't early dementia. Oestrogen plays a critical role in neurotransmitter function, particularly acetylcholine, which is directly involved in memory and cognition. As oestrogen fluctuates, so does your cognitive sharpness.",
      "Anxiety that appears from nowhere — Many women in perimenopause develop anxiety for the first time in their lives. Oestrogen modulates serotonin and GABA, both of which regulate mood and calm. When oestrogen drops, these systems become less stable.",
      "Heart palpitations — Oestrogen helps regulate heart rhythm. Fluctuations can cause noticeable palpitations that send women to A&E convinced they\'re having a cardiac event.",
      "Burning mouth syndrome, electric shock sensations, and formication (the feeling of insects crawling on your skin) — These are real. They\'re neurological. And they\'re hormone-related.",
      "Rage — Not irritability, rage. The kind that feels disproportionate and frightening. This is one of the most commonly reported and least discussed perimenopausal symptoms.",
      "Joint pain and stiffness, recurrent UTIs, vaginal dryness, hair thinning, sleep disruption, hot flushes and night sweats, weight redistribution around the middle, and changes to skin elasticity — these are some of the more widely recognised symptoms, but they sit alongside the lesser-known ones above.",
      "From the pharmacy side, I want to address HRT directly. Hormone Replacement Therapy remains the most effective treatment for perimenopausal and menopausal symptoms. The fear that surrounded HRT for two decades came primarily from the Women\'s Health Initiative study in 2002, which has since been extensively reanalysed. The original headlines overstated the risks and understated the benefits. For most women under 60 who are within ten years of menopause onset, the benefits of HRT — including cardiovascular protection, bone density preservation, and symptom relief — significantly outweigh the risks.",
      "HRT is not the only tool. Lifestyle interventions have strong evidence behind them: resistance training (critical for bone density and metabolic health during this transition), adequate protein intake (research suggests 1.2-1.6g per kg of body weight), stress management, and prioritising sleep quality. These aren\'t alternatives to medical care — they\'re partners to it.",
      "If you\'re reading this and recognising yourself, here\'s what I\'d say: you are not losing your mind. Your body is going through a significant hormonal transition, and you deserve proper medical support. Ask your GP about perimenopause specifically. If they dismiss you, you are within your rights to seek a second opinion or request a referral to a menopause specialist.",
      "This is not something to just push through. This is something to understand, manage, and navigate with the right support around you.",
      "EPISODE_LINK:I discussed this in depth with menopause coach Catherine O\'Keeffe. Watch the full conversation: https://youtube.com/watch?v=Jk0BoqMUvyM",
    ],
  },
  {
    id: 'restriction-vs-nourishment',
    title: 'The Biology of Restriction: Why Cutting Food Groups Backfires',
    excerpt: 'Restriction diets trigger a cascade of hormonal responses designed to make you eat more. Understanding the biology is the first step to breaking the cycle.',
    date: 'January 2026',
    readTime: '6 min read',
    category: 'Nutrition',
    image: '/brand-collab.jpg',
    content: [
      "Every January I watch the same cycle play out. People cut their calories dramatically, eliminate entire food groups, white-knuckle their way through two or three weeks of deprivation, and then feel like failures when they inevitably stop. The wellness industry calls this a lack of discipline. The science calls it a perfectly normal physiological response.",
      "Your body is not designed to be restricted. It\'s designed to survive.",
      "When you significantly reduce your caloric intake, your body interprets this as a threat. It doesn\'t know the difference between a trendy elimination diet and an actual food shortage. The response is the same: a coordinated hormonal cascade designed to make you eat.",
      "Leptin — the hormone that signals fullness — drops. Ghrelin — the hormone that drives hunger — increases. Your basal metabolic rate decreases as your body tries to conserve energy. Thyroid function can slow. Cortisol often rises. And your brain\'s reward centres become hypersensitive to food cues, particularly high-calorie, high-fat, high-sugar foods. This isn\'t weakness. This is endocrinology.",
      "The research on this is robust. A landmark study published in the New England Journal of Medicine followed participants for a year after weight loss and found that their appetite hormones remained significantly disrupted even twelve months later. The body doesn\'t just bounce back from restriction. It remembers it.",
      "From behind the pharmacy counter, I see the downstream effects constantly. Fatigue. Hair thinning. Brittle nails. Disrupted menstrual cycles. Poor concentration. Recurring infections. Low mood. These aren\'t signs that a diet is working. These are signs that a body is being under-fuelled.",
      "So what\'s the alternative? It starts with adequacy. Before thinking about what to subtract, the question should be: am I eating enough? Enough total energy. Enough protein (most adults need significantly more than they think — 0.8g per kg is the minimum to prevent deficiency, not the amount for optimal health). Enough fibre (30g per day is the target, and most Irish adults get roughly half that). Enough micronutrient diversity.",
      "The concept of food addition rather than food subtraction is clinically sound. Adding a portion of vegetables to a meal you already eat. Adding a protein source to breakfast. Adding a handful of nuts as a snack. Adding more colour and variety across the week. This approach improves nutritional status without triggering the restriction-binge cycle.",
      "I also want to address the language we use around food, because language shapes behaviour. Words like \"clean,\" \"cheat,\" \"guilty pleasure,\" and \"being good\" create a moral framework around eating that has no place in nutrition science. Food is not moral. A biscuit is not a character flaw. A salad is not a virtue. When we attach morality to eating, we create shame — and shame is the least effective motivator for long-term behaviour change that exists.",
      "If you\'re reading this in January and feeling the pressure to overhaul your diet: you probably don\'t need an overhaul. You probably need to eat more consistently, more adequately, and with less guilt. That\'s not a headline that sells supplements. But it\'s the truth.",
      "EPISODE_LINK:I explored this with registered dietitian Ciara McNulty and her \"abundance approach.\" Watch the full conversation: https://youtube.com/watch?v=X8C60cZTRYc",
    ],
  },
  {
    id: 'gut-health-evidence',
    title: 'Your Gut Health Guide: What the Evidence Actually Says',
    excerpt: 'Probiotics, bloating, leaky gut, the microbiome — there\'s a lot of noise. Here\'s what we know, what we don\'t, and what\'s worth your money.',
    date: 'February 2026',
    readTime: '7 min read',
    category: 'Gut Health',
    image: '/studio-scene.jpg',
    content: [
      "\"Gut health\" might be the most co-opted term in modern wellness. It\'s used to sell everything from probiotic supplements to celery juice to coffee enemas. And as a pharmacist, I find it genuinely frustrating — because gut health is a real, important area of medicine that deserves better than what Instagram is doing with it.",
      "Let me break down what we actually know.",
      "Your gut microbiome is the community of trillions of microorganisms — bacteria, fungi, viruses, archaea — that live in your gastrointestinal tract, primarily your large intestine. Research into the microbiome has exploded over the past fifteen years, and what we\'ve learned is genuinely fascinating: these organisms influence immune function, metabolic health, mental health via the gut-brain axis, nutrient absorption, and even drug metabolism (which, as a pharmacist, I find particularly relevant).",
      "But here\'s what the wellness industry doesn\'t tell you: we\'re still in the early stages of understanding what a \"healthy\" microbiome looks like. There is no single optimal composition. Diversity appears to be important — a wider variety of bacterial species is generally associated with better health outcomes — but we can\'t yet prescribe a specific microbial profile as a target.",
      "On probiotics: the evidence is specific, not general. Certain strains have good evidence for specific conditions. Lactobacillus rhamnosus GG has evidence for antibiotic-associated diarrhoea. Saccharomyces boulardii has evidence for preventing C. difficile infection. VSL#3 has evidence for ulcerative colitis maintenance. But the idea that taking a generic probiotic from the supermarket shelf will meaningfully improve your health? That\'s not supported by the current evidence. Most commercial probiotics contain strains that haven\'t been studied for the condition you\'re taking them for, at doses that may not be therapeutic, and many don\'t even survive the transit through your stomach acid.",
      "\"Leaky gut\" — or intestinal permeability — is real physiology, but it\'s been wildly misrepresented online. Your intestinal lining is selectively permeable by design. Increased permeability is observed in certain conditions (coeliac disease, Crohn\'s disease, severe alcohol use), but the claim that most people have \"leaky gut\" causing everything from fatigue to acne is not supported by evidence. It\'s a hypothesis being sold as a diagnosis.",
      "IBS affects roughly 10-15% of the global population, making it one of the most common gastrointestinal conditions. It\'s a disorder of gut-brain interaction — not a structural problem you can see on a scan. The low-FODMAP diet, developed by Monash University, is one of the most evidence-based dietary approaches for managing IBS symptoms. But it\'s designed as a short-term elimination and reintroduction protocol — typically six to eight weeks — to identify individual triggers. It was never intended as a permanent diet. Long-term unnecessary restriction of FODMAPs can reduce beneficial bacterial diversity and create nutritional gaps.",
      "What genuinely supports gut health, based on the evidence we have: dietary fibre diversity (aim for 30 different plant foods per week — vegetables, fruits, wholegrains, legumes, nuts, seeds, herbs, spices all count), adequate hydration, regular physical activity (which independently improves microbial diversity), managing chronic stress (the gut-brain axis is bidirectional — psychological stress directly affects gut motility and microbiome composition), adequate sleep, and minimising unnecessary antibiotic use.",
      "Before you spend money on a gut health supplement, test, or programme, ask three questions. Is the claim based on published human clinical trials, or is it extrapolated from animal studies or in-vitro research? Is the person selling it qualified and regulated? Is there a simpler, evidence-based intervention you haven\'t tried first?",
      "Your gut is more resilient than the wellness industry wants you to believe. For most people, the fundamentals — eating enough fibre, drinking enough water, moving regularly, managing stress — will do more than any expensive protocol. That\'s not glamorous advice. But it\'s honest.",
      "EPISODE_LINK:I went deep on this topic with IBS specialist dietitian Lorraine Cooney. Watch the full conversation: https://youtube.com/watch?v=VU4eDU1JC8s",
    ],
  },
];

function BlogCard({ post, onRead }: { post: BlogPost; onRead: () => void }) {
  return (
    <article
      className="group card-premium cursor-pointer overflow-hidden"
      onClick={onRead}
    >
      <div className="relative h-56 -mx-8 -mt-8 mb-6 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1 bg-wellness-red text-white text-[11px] font-semibold tracking-wider uppercase rounded-full">
          {post.category}
        </span>
      </div>

      <div className="flex items-center gap-4 text-soft-grey text-xs mb-3">
        <span className="flex items-center gap-1.5">
          <Calendar size={12} />
          {post.date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={12} />
          {post.readTime}
        </span>
      </div>

      <h3 className="font-serif text-2xl text-charcoal leading-snug mb-3 group-hover:text-wellness-red transition-colors duration-300">
        {post.title}
      </h3>

      <p className="text-muted-charcoal text-sm leading-relaxed mb-5">
        {post.excerpt}
      </p>

      <span className="inline-flex items-center gap-2 text-wellness-red text-sm font-medium group-hover:gap-3 transition-all duration-300">
        Read Article
        <ArrowRight size={14} />
      </span>
    </article>
  );
}

function BlogArticle({ post, onBack }: { post: BlogPost; onBack: () => void }) {
  return (
    <div className="max-w-3xl mx-auto animate-fade-in-up" style={{ animationDuration: '0.5s' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-charcoal hover:text-wellness-red text-sm font-medium mb-8 transition-colors"
      >
        <ChevronLeft size={16} />
        Back to Blog
      </button>

      {/* Hero image */}
      <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden mb-8">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
        <span className="absolute top-6 left-6 px-3 py-1 bg-wellness-red text-white text-[11px] font-semibold tracking-wider uppercase rounded-full">
          {post.category}
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-5 text-soft-grey text-sm mb-4">
        <span className="flex items-center gap-1.5">
          <Calendar size={14} />
          {post.date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} />
          {post.readTime}
        </span>
      </div>

      {/* Title */}
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-tight mb-2">
        {post.title}
      </h1>

      {/* Author */}
      <div className="flex items-center gap-3 mb-10 pb-8 border-b border-charcoal/8">
        <div className="w-10 h-10 rounded-full bg-wellness-red flex items-center justify-center">
          <span className="text-white font-serif text-sm font-semibold">LO</span>
        </div>
        <div>
          <p className="text-charcoal font-medium text-sm">Lauren O'Reilly</p>
          <p className="text-soft-grey text-xs">Pharmacist & Podcast Host</p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-6">
        {post.content.map((paragraph, i) => {
          // Check if it's the pillar list paragraph
          if (paragraph.includes('Pharmacy & Medication') && paragraph.includes('Mental Health')) {
            const pillars = [
              { emoji: '\uD83D\uDC8A', name: 'Pharmacy & Medication', desc: 'the truth about what works, drug interactions, and supplements worth your money.' },
              { emoji: '\uD83E\uDDE0', name: 'Mental Health', desc: 'anxiety, stress, therapy, and the science behind what helps.' },
              { emoji: '\uD83E\uDD57', name: 'Nutrition', desc: 'evidence-based eating, debunking food myths, and practical advice.' },
              { emoji: '\uD83D\uDCAA', name: 'Fitness & Recovery', desc: 'exercise science, injury prevention, and what the research really says.' },
              { emoji: '\uD83C\uDF3F', name: 'Holistic Wellness', desc: 'sleep, gut health, hormones, and the connections between them all.' },
            ];
            return (
              <div key={i} className="grid gap-3 my-8">
                {pillars.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-soft-pink-light border border-wellness-red/5 transition-all hover:border-wellness-red/15"
                  >
                    <span className="text-xl mt-0.5">{p.emoji}</span>
                    <div>
                      <span className="font-semibold text-charcoal text-sm">{p.name}</span>
                      <span className="text-muted-charcoal text-sm"> — {p.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            );
          }

          // Pull quote for key statements
          if (paragraph === "That's exactly why I created The Wellness Script.") {
            return (
              <blockquote
                key={i}
                className="relative pl-6 py-2 my-10 border-l-4 border-wellness-red"
              >
                <p className="font-serif text-2xl sm:text-3xl text-charcoal italic leading-snug">
                  {paragraph}
                </p>
              </blockquote>
            );
          }

          // Tagline
          if (paragraph === 'The Wellness Script. Truth in a noisy wellness world.') {
            return (
              <div key={i} className="text-center py-10 my-6">
                <p className="font-serif text-3xl sm:text-4xl text-wellness-red font-semibold leading-snug">
                  The Wellness Script.
                </p>
                <p className="font-serif text-xl text-muted-charcoal mt-2 italic">
                  Truth in a noisy wellness world.
                </p>
              </div>
            );
          }

          // Episode link CTA
          if (paragraph.startsWith('EPISODE_LINK:')) {
            const text = paragraph.replace('EPISODE_LINK:', '');
            const urlMatch = text.match(/(https:\/\/[^\s]+)/);
            const label = text.replace(urlMatch?.[0] || '', '').trim();
            return (
              <div key={i} className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-wellness-red to-[#9A1028] text-white">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">Listen to the episode</p>
                    <p className="text-white/80 text-sm leading-relaxed mb-3">{label}</p>
                    {urlMatch && (
                      <a href={urlMatch[0]} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-4 py-2 bg-white text-wellness-red text-sm font-semibold rounded-full hover:bg-white/90 transition-colors">
                        Watch on YouTube <ArrowRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          // Pull quote — sentences that are short, punchy, standalone statements
          if (paragraph.length < 80 && (
            paragraph.startsWith("Your body is not designed") ||
            paragraph.startsWith("This isn't a personal failing") ||
            paragraph.startsWith("Sleep isn't one thing") ||
            paragraph.startsWith("Nothing is wrong with you") ||
            paragraph === "That's exactly why I created The Wellness Script."
          )) {
            return (
              <blockquote key={i} className="relative pl-6 py-2 my-10 border-l-4 border-wellness-red">
                <p className="font-serif text-2xl sm:text-3xl text-charcoal italic leading-snug">{paragraph}</p>
              </blockquote>
            );
          }

          return (
            <p key={i} className="text-muted-charcoal text-base leading-[1.85] font-light">
              {paragraph}
            </p>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-14 p-8 rounded-3xl bg-gradient-to-br from-soft-pink to-soft-pink-light border border-wellness-red/8 text-center">
        <p className="font-serif text-2xl text-charcoal mb-2">Ready to listen?</p>
        <p className="text-muted-charcoal text-sm mb-6">
          Season 2 is streaming now on all major platforms.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="https://open.spotify.com" target="_blank" rel="noopener" className="btn-primary text-sm px-6 py-3">
            Spotify
          </a>
          <a href="https://podcasts.apple.com" target="_blank" rel="noopener" className="btn-secondary text-sm px-6 py-3">
            Apple Podcasts
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener" className="btn-outline text-sm px-6 py-3">
            YouTube
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Newsletter Popup ───────────────────────────────────────────────────

// Lauren's tenant id — same one used by /lib/inbox.ts. Subscribers
// land in tenants/{LAUREN_TENANT_ID}/newsletter_subscribers via the
// public subscribeNewsletter Cloud Function so she can blast a real
// newsletter from her admin instead of seeing emails get stranded in
// each visitor's own localStorage.
const LAUREN_TENANT_ID = '1ibQwbtxvk3BGcBOeZA4';
const SUBSCRIBE_URL = 'https://us-central1-freemi-3f7c7.cloudfunctions.net/subscribeNewsletter';

function NewsletterPopup({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(SUBSCRIBE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tenantId: LAUREN_TENANT_ID, email: clean, source: 'newsletter-popup' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.error) throw new Error(json?.error || `HTTP ${res.status}`);
      setSubmitted(true);
      setTimeout(onClose, 2500);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Try again?');
    } finally {
      setSubmitting(false);
    }
  }, [email, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl overflow-hidden"
        style={{ boxShadow: '0 30px 80px rgba(193,18,47,0.15), 0 10px 30px rgba(0,0,0,0.1)' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
        >
          <X size={16} />
        </button>

        {/* Top gradient section */}
        <div className="relative px-8 pt-10 pb-8"
          style={{ background: 'linear-gradient(135deg, #C1122F 0%, #9A1028 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.4), transparent 60%)' }} />
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-5 backdrop-blur-sm">
              <Mail size={24} className="text-white" />
            </div>
            <h3 className="font-serif text-3xl text-white leading-tight">
              Get the script<br />
              <span className="text-white/80 italic">before everyone else.</span>
            </h3>
            <p className="text-white/70 text-sm mt-3 leading-relaxed">
              Evidence-based wellness insights, new episode alerts, and things I only share by email. No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Form section */}
        <div className="bg-white px-8 py-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-4 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-4">
                  <CheckCircle2 size={28} className="text-green-500" />
                </div>
                <p className="font-serif text-xl text-charcoal">You're in.</p>
                <p className="text-muted-charcoal text-sm mt-1">Check your inbox for a welcome from me.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-5 py-3.5 rounded-xl text-sm font-medium outline-none transition-all"
                  style={{
                    background: '#F9F5F4',
                    border: '1.5px solid rgba(193,18,47,0.1)',
                  }}
                  onFocus={e => {
                    e.currentTarget.style.borderColor = 'rgba(193,18,47,0.3)';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(193,18,47,0.06)';
                  }}
                  onBlur={e => {
                    e.currentTarget.style.borderColor = 'rgba(193,18,47,0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-5 py-3.5 rounded-xl text-white text-sm font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-wait"
                  style={{ background: 'linear-gradient(135deg, #C1122F, #9A1028)' }}
                >
                  {submitting ? 'Subscribing…' : "Subscribe — it's free"}
                </button>
                {error && (
                  <p className="text-[12px] text-red-600 mt-1 px-1" role="alert">{error}</p>
                )}
                <p className="text-center text-soft-grey text-[11px] pt-1">
                  One email per week, max.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

const Blog = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [showNewsletter, setShowNewsletter] = useState(false);

  // Show newsletter popup 2s after blog section enters viewport
  useEffect(() => {
    const dismissed = sessionStorage.getItem('newsletter_dismissed');
    const subscribed = localStorage.getItem('newsletter_subscribers');
    if (dismissed || (subscribed && JSON.parse(subscribed).length > 0)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setShowNewsletter(true), 2000);
          observer.disconnect();
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!headerRef.current || activePost) return;

    gsap.fromTo(
      headerRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, [activePost]);

  return (
    <section ref={sectionRef} id="blog" className="py-24 sm:py-32 bg-white">
      <div className="section-container">
        {activePost ? (
          <BlogArticle
            post={activePost}
            onBack={() => {
              setActivePost(null);
              setTimeout(() => {
                document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
          />
        ) : (
          <>
            <div ref={headerRef}>
              <span className="text-wellness-red text-sm font-semibold tracking-widest uppercase">
                BLOG
              </span>
              <h2 className="section-title mt-4">
                Thoughts & <span className="text-wellness-red italic">insights</span>.
              </h2>
              <p className="text-muted-charcoal text-lg mt-4 max-w-xl">
                Evidence-based perspectives on health, wellness, and the stories behind the podcast.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
              {BLOG_POSTS.map((post) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  onRead={() => {
                    setActivePost(post);
                    setTimeout(() => {
                      document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Newsletter Popup */}
      <AnimatePresence>
        {showNewsletter && (
          <NewsletterPopup onClose={() => {
            setShowNewsletter(false);
            sessionStorage.setItem('newsletter_dismissed', 'true');
          }} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Blog;
