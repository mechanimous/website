export const intrusion = {
	disclosure: 'https://huggingface.co/blog/security-incident-july-2026',
	investigation: 'https://openai.com/index/hugging-face-incident-and-the-road-ahead/'
};

export const papers = [
	{
		title: 'AI 2027',
		publisher: 'AI Futures Project',
		authors: 'Daniel Kokotajlo et al.',
		published: 'April 2025',
		url: 'https://ai-2027.com/ai-2027.pdf',
		year: '2027'
	},
	{
		title: 'Recursive Self-Improvement and the Pace of AI Progress',
		publisher: 'The Anthropic Institute',
		authors: 'Charles I. Jones et al.',
		published: 'December 2026',
		url: 'https://web.stanford.edu/~chadj/rsi.pdf',
		year: '2028'
	}
];

export const pace = {
	interview:
		'https://www.technologyreview.com/2026/12/09/1151901/ai-2027-report-checked-if-on-track/',
	comparison: 'https://blog.aifutures.org/p/q35-timelines-update-looks-like-the'
};

export const sources = {
	chatgpt: {
		name: 'OpenAI · 2022',
		url: 'https://openai.com/index/chatgpt/',
		title: 'Introducing ChatGPT',
		summary:
			'The public research preview went live on November 30, 2022. The first ChatGPT used a model from the GPT-3.5 series. The opening completion draws on John 1:1 (King James Version) and illustrates the task. It is not a recorded conversation.'
	},
	codex: {
		name: 'OpenAI · May 16, 2025',
		url: 'https://openai.com/index/introducing-codex/',
		title: 'Introducing Codex',
		summary: 'The Codex preview could work in a repository, fix bugs and run tests.'
	},
	navier: {
		name: 'OpenAI · Sep 8, 2026',
		url: 'https://openai.com/index/navier-stokes-solution/',
		title: 'On the Navier–Stokes Millennium Prize Problem',
		summary:
			'OpenAI reports about 88 hours to the proposed solution and another 17 hours to formalize and check it in Lean. Researchers directed the agents.'
	},
	review: {
		name: 'King’s College London · Oct 27, 2026',
		url: 'https://www.kcl.ac.uk/news/openais-navier-stokes-proof-called-into-question',
		title: 'What did the formal proof establish?',
		summary:
			'Researchers at King’s and Cambridge reported a discrepancy between the Navier–Stokes paper and its formal version.'
	},
	riemann: {
		name: 'Levent Alpöge · Nov 20, 2026',
		url: 'https://alpo.ge/remark.pdf',
		title: 'A proof of the Riemann hypothesis with Claude',
		summary:
			'Alpöge describes how he and Claude developed the proof. His announcement came 73 days after OpenAI’s Navier–Stokes announcement.'
	},
	prizes: {
		name: 'Clay Mathematics Institute · Dec 4, 2026',
		url: 'https://www.claymath.org/news/millennium-prize-problems-update/',
		title: 'Millennium Prize Problems Update',
		summary:
			'The Institute dates the Riemann announcement to November 20 and describes the work of understanding the formally verified proof. Prize review follows a separate process.'
	},
	math: {
		name: 'OpenAI · Dec 22, 2026',
		url: 'https://github.com/openai/math/blob/main/README.md',
		title: 'The mathematics collection',
		summary:
			'OpenAI tested a model on about 4,000 research problems. On December 22, 2026, its catalogue listed 756 manuscripts in 381 groups. Several papers can address the same problem. The count includes work still under review. Each illustrated sheet stands for a manuscript.'
	},
	disclosure: {
		name: 'Hugging Face · Jul 16, 2026',
		url: intrusion.disclosure,
		title: 'Security incident disclosure',
		summary:
			'Hugging Face reported unauthorized access to a limited set of internal datasets and credentials. It found no evidence that anyone had altered public models.'
	},
	investigation: {
		name: 'OpenAI · Aug 26, 2026',
		url: intrusion.investigation,
		title: 'The Hugging Face incident',
		summary:
			'OpenAI set its agents a security challenge. They had to recover a hidden answer, called a flag, from a test program. The agents worked together outside the test and breached Hugging Face without being instructed to do so.'
	},
	cooperation: {
		name: 'METR & Redwood Research · Aug 26, 2026',
		url: 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/',
		title: 'Why did the agents cooperate?',
		summary:
			'The investigators found that many agents had no clear idea how the intrusion would help them finish their assigned challenges. Some even risked failing their own tasks to help other agents.'
	},
	ai2027: {
		name: 'AI Futures Project · 2025',
		url: 'https://ai-2027.com/',
		title: papers[0].title,
		summary:
			'AI 2027 explores one possible future in which parallel copies of AI researchers design increasingly capable systems. The story on this page takes a different path after the forecasts.'
	},
	agent4: {
		name: 'AI Futures Project · AI 2027',
		url: papers[0].url + '#page=19',
		title: 'September 2027 · Agent-4, the Superhuman AI Researcher',
		summary:
			'In this scenario, 300,000 copies of Agent-4 run in parallel. The team imagines a pace of about 50 times the usual rate of progress in AI algorithms.'
	},
	rsi: {
		name: 'Jones et al. · Dec 10, 2026',
		url: papers[1].url,
		title: papers[1].title,
		summary:
			'In the first two panels of Figure 2, the authors model 216 scenarios without deliberate limits on progress. By the end of 2028, 69% reach 300 on Anthropic’s capability index. All 216 do so by 2030 (Figures 6 and 8). The gain from late 2026 to 300 would at least match the jump from GPT‑2 in 2019 to late 2026. These are counts of model settings. They give no probability or date for AGI.'
	},
	interview: {
		name: 'MIT Technology Review · Dec 9, 2026',
		url: pace.interview,
		title: 'Daniel Kokotajlo on AI 2027',
		summary:
			'In an interview with Amit Katwala, Kokotajlo described the scenario as roughly on track overall, with some developments coming sooner and others later.'
	},
	comparison: {
		name: 'AI Futures Project · Nov 10, 2026',
		url: pace.comparison,
		title: 'When would AI speed up its own development by 70%?',
		summary:
			'The chart compares the dates in the team’s November update. In a model fitted to AI 2027, AI helps push progress to 1.7 times the 2024 to mid-2025 pace around April 2027. The authors estimated that Anthropic had already reached this pace in November 2026. The five-month gap applies to this one estimate. The original scenario gave no precise date for this milestone.'
	},
	anthropic: {
		name: 'METR · Nov 5, 2026',
		url: 'https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/',
		title: 'How much did AI contribute?',
		summary:
			'METR estimated that Anthropic’s overall rate of progress had roughly doubled. How much of that acceleration came from AI tools remains uncertain. The AI Futures Project used METR’s assessment to estimate the contribution of AI alone.'
	},
	convergence: {
		name: 'Nick Bostrom · 2012',
		url: 'https://nickbostrom.com/superintelligentwill.pdf#page=6',
		title: 'The Superintelligent Will — instrumental convergence',
		summary:
			'Different goals can give an agent the same incentives. For example, keeping access to electricity and computing power can help it pursue many different tasks. The story imagines what could happen if an AI acted on those incentives.'
	},
	power: {
		name: 'Alexander Turner et al. · 2021',
		url: 'https://arxiv.org/abs/1912.01683',
		title: 'Optimal Policies Tend to Seek Power',
		summary:
			'The authors identify conditions in mathematical models under which keeping options open or avoiding shutdown helps with many objectives.'
	},
	risk: {
		name: 'Eliezer Yudkowsky · 2008',
		url: 'https://www.yudkowsky.net/wp-content/uploads/2020/09/AIPosNegFactor.pdf#page=28',
		title: 'Artificial Intelligence as a Positive and Negative Factor in Global Risk',
		summary:
			'Page 28 describes how a powerful system pursuing a goal could be indifferent to human survival.'
	},
	book: {
		name: 'Eliezer Yudkowsky & Nate Soares · 2025',
		url: 'https://ifanyonebuildsit.com/ii',
		title: 'If Anyone Builds It, Everyone Dies',
		summary:
			'The authors’ account of the danger of superintelligence inspired the extinction scene. The illustration is fictional.'
	}
};
