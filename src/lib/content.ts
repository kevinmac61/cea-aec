import type { Lang } from './i18n.js';

type Item = { title: string; text: string };
type Person = { name: string; role: string; photo: 'joanne' | 'julie' | 'emily'; bio: string[] };

export type Content = {
	home: {
		title: string;
		description: string;
		headline: string;
		headlineAccent: string;
		intro: string;
		ctaEmployers: string;
		ctaJobSeekers: string;
		benefitsHeading: string;
		benefitsLead: string;
		body: string[];
		highlights: Item[];
		paths: { employers: Item; jobSeekers: Item; cta: string };
		closing: string;
		closingCta: string;
	};
	employers: {
		title: string;
		description: string;
		lead: string;
		intro: string[];
		benefitsHeading: string;
		benefitsLead?: string;
		benefitsSub?: string;
		benefits: string[];
		training: { heading: string; body: string[] };
		followUp: { heading: string; body: string[]; listLead: string; list: string[] };
		cta: string;
	};
	jobSeekers: {
		title: string;
		description: string;
		lead: string;
		form: { label: string; file: 'docs/CEA-Referral-form-English.pdf' | 'docs/AEC-Formulaire-demande-de-service.pdf' };
		who: { heading: string; body: string; criteria: string[] };
		location: { heading: string; body: string; counties: string[] };
		services: { heading: string; lead: string; items: Item[] };
		cta: string;
	};
	about: {
		title: string;
		description: string;
		heading: string;
		body: string[];
		stats: { value: string; label: string }[];
		avenue: { heading: string; body: string; linkLead: string };
		teamHeading: string;
		team: Person[];
		funding: string;
		members: string;
		division: string;
	};
	contact: {
		title: string;
		description: string;
		lead: string;
		form: {
			name: string;
			email: string;
			subject: string;
			message: string;
			required: string;
			submit: string;
			sending: string;
			note: string;
			success: string;
			error: string;
		};
		officeHeading: string;
	};
	privacy: { title: string; description: string; sections: { heading?: string; body: string[] }[] };
};

const en: Content = {
	home: {
		title: 'Community Employment Agency – Supported Employment in Southeast New Brunswick',
		description:
			'Community Employment Agency (CEA), a division of METS Inc., provides supported employment services to persons diagnosed with intellectual disabilities and persons with brain injury.',
		/* eyebrow: 'Community Employment Agency (CEA) · a division of METS Inc.', */
		headline: 'Connecting individuals and business leaders',
		headlineAccent: 'throughout the southeast region of New Brunswick.',
		intro:
			'Provides supported employment services to persons diagnosed with “Intellectual Disabilities” (including those considered slow learners) as well as persons with “Brain Injury”.',
		ctaEmployers: 'I’m an employer',
		ctaJobSeekers: 'I’m looking for work',
		benefitsHeading: 'Everyone benefits',
		benefitsLead:
			'from an inclusive working environment, including staff, managers, leaders, and persons with disabilities.',
		body: [
			'The Community Employment Agency (CEA) provides assistance with recruitment, training and retention with a focus on diversity and inclusion to fill entry level positions. As needed, a professional Job Coach provides on-site orientation, training and follow-up services at no cost to you, the employer or your new employee.',
			'Employer satisfaction is a primary goal. The job will be done to your standards, guaranteed. Let us assist you in accessing this untapped labour market in your area. It’s a win-win scenario for all parties involved. It just makes sense.'
		],
		highlights: [
			{ title: 'Recruitment', text: 'Diversity and inclusion to fill entry level positions.' },
			{ title: 'Training', text: 'A professional Job Coach provides on-site orientation and training.' },
			{ title: 'Retention', text: 'Follow-up services to ensure consistent employer satisfaction.' }
		],
		paths: {
			employers: {
				title: 'Employers',
				text: 'Recruitment, on-site training and follow-up — at no cost to you, done to your standards.'
			},
			jobSeekers: {
				title: 'Job Seekers',
				text: 'Assessment, counselling, job search and on-site support — all at no cost to the individual.'
			},
			cta: 'Learn more'
		},
		closing: 'It’s a win-win scenario for all parties involved. It just makes sense.',
		closingCta: 'Contact us'
	},
	employers: {
		title: 'Employers',
		description:
			'Hire with confidence. CEA provides recruitment, on-site Job Coach training and follow-up services to employers at no cost.',
		lead: 'Employers agree that it is important, when hiring, to find someone who can get the job done.',
		intro: [
			'It is of equal importance to have an employee who comes to work consistently and tackles all job assignments.',
			'The human and financial resources required to continue to be seeking out and renewing the labour pool are extensive. Employers are facing this challenge by turning to diversity and inclusion, particularly with persons with disabilities. Successful employers know that when recruitment and hiring practices are inclusive to employees with a disability, the employer benefits from increased innovation, increased productivity, reduced recruitment costs, higher staff retention and reduced costs associated with training and safety.'
		],
		benefitsHeading: 'Benefits to You',
		benefitsLead:
			'Studies and research clearly demonstrate the valid economic benefits to your business when you hire a person with a disability.',
		benefitsSub: 'What you can expect from being an inclusive employer',
		benefits: [
			'A better rate of attendance, punctuality, teamwork and safety in the workplace by all staff.',
			'Demonstrates that your company values diversity.',
			'Freeing up your business resources to complete other tasks and increase productivity.',
			'Work Safe: Disabled employees are less likely to obtain an injury at work than non-disabled employees.',
			'Retention: Disabled employees stay on the job five times longer than non-disabled employees, greatly reducing the cost of hiring.',
			'Opportunity to access this untapped labour market in your area.'
		],
		training: {
			heading: 'Training',
			body: [
				'As needed, a professional Job Coach can provide orientation and training to your new employee at your job site.',
				'At no cost to you, this service begins on the employee’s first day on the job. This minimizes interruption of your company’s routine and ensures that job duties are completed fully, to your standards.',
				'The Job Coach provides any necessary supports for the employee to learn all job requirements. As the employee achieves independence in their position the Job Coach gradually transitions into monitoring services and the employee continues to work independently under the supervision of the employer.',
				'Community Employment Agency provides follow up services as needed or as mutually agreed upon to ensure consistent employer satisfaction.'
			]
		},
		followUp: {
			heading: 'Follow-up',
			body: [
				'Community Employment Agency provides, at no cost to you, professional follow-up services to ensure that your company’s standards are maintained.',
				'A professional Job Coach is available to monitor your employee’s performance through telephone, E-mail contact and on-site visits.'
			],
			listLead: 'You are assured that support is available as needed if matters arise such as:',
			list: [
				'changes in management or co-workers',
				'changes in job requirements',
				'changes in work performance',
				'changes in work environment'
			]
		},
		cta: 'Talk to us about hiring'
	},
	jobSeekers: {
		title: 'Job Seekers',
		description:
			'Free employment services for persons with intellectual disabilities or brain injury in Kent, Westmorland and Albert counties, New Brunswick.',
		lead: 'CEA offers a variety of services to assist persons in their employment goals. All services are at no cost to the individual.',
		form: { label: 'CEA Referral Form (EN)', file: 'docs/CEA-Referral-form-English.pdf' },
		who: {
			heading: 'Who do we serve?',
			body: 'Persons diagnosed with “Intellectual Disability” (including those considered slow learners) & persons with “Brain Injury”, who would demonstrate the potential for success within a community employment setting given short term support.',
			criteria: ['Be unemployed or underemployed']
		},
		location: {
			heading: 'Location of Services',
			body: 'Our services are available to individuals residing in the southeast region of New Brunswick, including the counties of Kent, Westmorland and Albert. Persons residing in these areas will have the option of receiving services in their home areas.',
			counties: ['Kent', 'Westmorland', 'Albert']
		},
		services: {
			heading: 'Services Provided',
			lead: 'CEA offers a variety of services to assist persons in their employment goals. All services are at no cost to the individual.',
			items: [
				{ title: 'Vocational Assessment', text: 'A process of determining employment strengths and needs.' },
				{
					title: 'Employment Counseling',
					text: 'Career orientation, interview skills, resume development, career decisions, etc.'
				},
				{ title: 'Work Search', text: 'Marketing clients to prospective employers.' },
				{
					title: 'Job Match',
					text: 'Individuals are matched to a particular employer dependant upon skills/abilities and requirements of the job.'
				},
				{
					title: 'On-Site Support',
					text: 'One-on-one on-site training is provided by qualified Job Coaches. The duration of on-site support is considered short-term.'
				},
				{
					title: 'Employment Maintenance/Monitoring',
					text: 'Process designed on an individual basis which ensures the stability of the placement and identifies the need for additional training and support.'
				}
			]
		},
		cta: 'Questions? Get in touch'
	},
	about: {
		title: 'About',
		description:
			'Since the early 1980s, the Community Employment Agency has provided supported employment services to the Greater Moncton business community.',
		heading: 'Community Employment Agency (CEA)',
		body: [
			'The Community Employment Agency (CEA) is a division of Moncton Employment & Training Services Inc. which provides supported employment services to persons with intellectual disabilities (including those considered slow learners) and persons with brain injury.',
			'The Community Employment Agency has been providing supported employment services to the Greater Moncton Business Community since the early 1980’s. In 2003, CEA expanded its services to include the south east region of New Brunswick and partners with inclusive employers to help fill their personnel and labour needs. CEA works with employers and individuals to ensure long term success. All of our services, including Job Coach supports are at no cost to either the job seeker or the employer. CEA offers services in both official languages.',
			'We are success oriented, providing services which generate positive long term outcomes for both employers and job seekers.'
		],
		stats: [
			{ value: '1980s', label: 'Serving Greater Moncton since the early 1980’s' },
			{ value: '2003', label: 'Expanded to the south east region of New Brunswick' },
			{ value: '$0', label: 'No cost to either the job seeker or the employer' },
			{ value: 'EN · FR', label: 'Services in both official languages' }
		],
		avenue: {
			heading: 'Proud Member of AvenueNB Cooperative',
			body: 'As part of our commitment to building an inclusive workforce, the Community Employment Agency is proud to be one of the 22 original founding member agencies of the AvenueNB Cooperative, established in April 2022. As part of this collaborative network, our shared pursuit is to break down barriers and increase the employment rate of persons with a disability in New Brunswick.',
			linkLead: 'Learn more at'
		},
		teamHeading: 'Our team',
		team: [
			{
				name: 'Joanne Cormier',
				role: 'Manager',
				photo: 'joanne',
				bio: [
					'As Manager of the Community Employment Agency, Joanne brings over 20 years of experience working with Moncton Employment & Training Services, Inc. As a Human Service Counselor, and previously the Manager of METS Employment Basics department, Joanne brings a wealth of knowledge and experience in providing training and supports to individuals with disabilities in our community.'
				]
			},
			{
				name: 'Julie Doherty',
				role: 'Job Developer',
				photo: 'julie',
				bio: [
					'As the Job Developer for the Community Employment Agency (CEA), Julie connects individuals and employers across the southeast region of New Brunswick. She works closely with both parties to meet employment needs and support successful, sustainable outcomes. Julie has been a staff member of Moncton Employment and Training Services, Inc. for over a decade, the parent organization of CEA, bringing deep organizational knowledge to her role. With over 20 years of experience in the human services field, Julie brings unmatched passion, commitment, and energy. She is especially enthusiastic about educating employers on the value of hiring persons with disabilities and collaborating with all stakeholders to ensure long-term success.'
				]
			},
			{
				name: 'Emily Jeffries',
				role: 'Employment Counsellor',
				photo: 'emily',
				bio: [
					'As the Employment Counsellor for the Community Employment Agency (CEA), Emily brings to this position 20+ years within the Human Service field, supporting individuals within various departments throughout Moncton Employment & Training Services. Emily assists individuals of the service in employment counselling reviewing and identifying interests, strengths, abilities, support needs and skills. She also assists in all aspect of the employment action plan as needed. Emily supports individuals to discover their work preferences, helping individuals explore career choices and exploring various types of employment.',
					'Her current role as Employment Counsellor has given her the opportunity to continue to develop professional relationships with clients, stakeholders and other agencies, working with a team who shares a common vision for excellence in employment for people with disabilities.'
				]
			}
		],
		funding:
			'Funded by the Government of Canada and the Province of New Brunswick through the Canada-New Brunswick Labour Market Agreements.',
		members: 'Proud Members',
		division: 'A division of METS Inc.'
	},
	contact: {
		title: 'Contact',
		description: 'Contact the Community Employment Agency in Moncton, New Brunswick.',
		lead: 'Whether you are an employer or a job seeker, we would be glad to hear from you.',
		form: {
			name: 'Your Name',
			email: 'Your Email',
			subject: 'Subject',
			message: 'Your Message',
			required: 'required',
			submit: 'Send message',
			sending: 'Sending…',
			note: 'Your message goes straight to our office.',
			success: 'Thank you — your message has been sent. We will get back to you soon.',
			error: 'Sorry, your message could not be sent. Please try again, or email us directly.'
		},
		officeHeading: 'Office Location'
	},
	privacy: {
		title: 'Privacy Policy',
		description: 'Privacy policy for the Community Employment Agency (CEA) website.',
		sections: [
			{
				body: [
					'Community Employment Agency (CEA) is committed to protecting your privacy. Name, address, email address and other personal information are all voluntarily submitted through our online contact form.',
					'Community Employment Agency (CEA) respects your right to personal privacy. We never sell, share, or distribute any personal information we collect on our site with any third party. There’s no personal medical information stored on this website. All information submitted to Community Employment Agency (CEA) through this web site is held in strict confidence.',
					'Most web sites collect some sort of information about their visitors in order to gather statistics about how many visitors they get each month, what are the most and least popular pages on the web site, where there may be problems in serving certain pages to visitors, etc. In an effort to answer questions such as these, Community Employment Agency (CEA) also collects certain basic information about its visitors.',
					'Please note, however, that Community Employment Agency (CEA) has no interest in personally identifying its users. This would be practically quite difficult, and quite an unnecessary task to accomplish anyway. The only thing that we are interested in is the overall statistics of its readership. Cumulative figures that provide a picture of visitor traffic to our site are vital in our efforts to attract advertisers–upon whose support the site depends–and to monitor how well our web server is keeping up with our ever-increasing readership.',
					'So what information does Community Employment Agency (CEA) collect about its visitors? Each time someone visits the site, our web server logs a number of details–if they are available–including the IP address of the visitor’s computer and/or Internet service provider, the domain name and country of origin of that computer, its operating system, and the type of web browser being used.',
					'In addition to the statistics that our own web server collects, the third-party advertising agencies that we work with may also collect certain information through the use of banner ads.'
				]
			},
			{
				heading: 'Third Party Advertising',
				body: [
					'We may use third-party advertising companies to serve ads when you visit our website. These companies may use information (not including your name, address, email address or telephone number) about your visits to this and other websites in order to provide advertisements on this site and other sites about goods and services that may be of interest to you.'
				]
			},
			{
				heading: 'Third Party Cookies',
				body: [
					'In the course of serving advertisements to this site, our third-party advertiser may place or recognize a unique “cookie” on your browser.',
					'If you wish not to have Community Employment Agency (CEA) keep any records of your visit to our site, even though it is our policy not to personally identify individual users but only to gather overall cumulative information about our visitors, then we suggest that you use an anonymous web browsing service such as Anonymizer.com. Such services typically hide all information about particular users from web sites, which log visits from the anonymous service instead of the users’ own computers.',
					'If you have any questions about our privacy policy, please contact us at cea-aec.ca/contact.',
					'This web site cea-aec.ca strives to comply with Canadian and New Brunswick laws regarding personal privacy.'
				]
			}
		]
	}
};

const fr: Content = {
	home: {
		title: 'Agence d’Emploi Communautaire – Emploi assisté dans le sud-est du Nouveau-Brunswick',
		description:
			'L’Agence d’Emploi Communautaire (AEC), une division de METS, Inc., offre des services d’emploi assisté pour les personnes ayant un diagnostic de déficience intellectuelle ou un traumatisme crânien.',
		/* eyebrow: 'Agence d’Emploi Communautaire (AEC) · une division de METS, Inc.', */
		headline: 'Mettant les individus en relation avec des dirigeants d’entreprise',
		headlineAccent: 'partout dans la région sud-est au Nouveau-Brunswick.',
		intro:
			'Nous offrons des services d’emploi assisté pour les personnes ayant un diagnostic de déficience intellectuelle (y compris celles ayant un retard d’apprentissage ou un traumatisme crânien) et qui peuvent réussir dans un milieu de travail si elles bénéficiaient d’un soutien à court terme.',
		ctaEmployers: 'Je suis employeur',
		ctaJobSeekers: 'Je cherche un emploi',
		benefitsHeading: 'Quand le milieu de travail favorise l’intégration de tous, tout le monde en profite',
		benefitsLead: 'le personnel, les cadres, les dirigeants, et les personnes avec un handicap.',
		body: [
			'L’Agence d’emploi communautaire (AEC) peut vous aider à recruter, à former et à retenir des employés en misant sur la diversité et l’inclusion pour combler des postes de niveau d’entrée. Au besoin, un entraineur d’emploi offre sur place des services d’initiation, de formation et de suivi, et ce, sans que vous l’employeur, ayez à payer quoi que ce soit.',
			'Notre objectif premier est la satisfaction des employeurs. Nous vous garantissons que le travail sera fait selon vos normes.',
			'Aidez-nous à vous donner accès à cette réserve de main-d’œuvre inexploitée dans votre secteur. Il s’agit d’un scénario avantageux pour tous. C’est tout à fait logique.'
		],
		highlights: [
			{ title: 'Recrutement', text: 'La diversité et l’inclusion pour combler des postes de niveau d’entrée.' },
			{ title: 'Formation', text: 'Un entraineur d’emploi offre sur place des services d’initiation et de formation.' },
			{ title: 'Rétention', text: 'Des services de suivi pour garantir un niveau constant de satisfaction.' }
		],
		paths: {
			employers: {
				title: 'Employeurs',
				text: 'Recrutement, formation sur place et suivi — sans frais pour vous, selon vos normes.'
			},
			jobSeekers: {
				title: 'Clientèle',
				text: 'Évaluation, conseil, recherche d’emploi et soutien sur place — tous les services sont gratuits.'
			},
			cta: 'En savoir plus'
		},
		closing: 'Il s’agit d’un scénario avantageux pour tous. C’est tout à fait logique.',
		closingCta: 'Contactez-nous'
	},
	employers: {
		title: 'Employeurs',
		description:
			'L’AEC offre aux employeurs, sans frais, des services de recrutement, de formation sur place par un entraineur d’emploi et de suivi.',
		lead: 'Les employeurs s’entendent pour dire que, à l’embauche, il est important de trouver une personne qui peut faire le travail.',
		intro: [
			'Il est tout aussi important d’avoir un employé qui se présente régulièrement au travail et qui s’attaque à toutes les tâches qui lui sont attribuées.',
			'Les ressources humaines et financières exigées pour continuer de dénicher des travailleurs et de renouveler la main-d’œuvre disponible sont considérables. Pour relever un tel défi, les employeurs se tournent vers la diversité et l’intégration, en cherchant en particulier à recruter des employés avec un handicap. Les employeurs qui réussissent sont les employeurs qui savent que, lorsque leurs pratiques de recrutement et d’embauche favorisent l’intégration des personnes handicapées, cela contribue à renforcer l’innovation, la productivité, et la rentabilité de l’entreprise, en plus de réduire les coûts de recrutement, d’assurer la rétention du personnel et de réduire les dépenses liées à la formation et à la sécurité.'
		],
		benefitsHeading: 'Les avantages',
		benefits: [
			'Meilleure assiduité, ponctualité, travail en équipe et sécurité dans le milieu de travail de la part de tous les membres du personnel.',
			'Plus grande fierté et loyauté, tant de la part des employés handicapés que la part des autres employés.',
			'Travail sécuritaire NB : les employés handicapés sont moins susceptibles de se blesser au travail que ceux qui n’ont pas d’handicap.',
			'Rétention : en moyenne, les employés handicapés gardent leur emploi cinq fois plus longtemps que les employés n’ayant pas d’handicap, ce qui réduit nettement les frais d’embauche.',
			'Vous pouvez profiter de cette réserve inexploitée de main-d’œuvre dans votre secteur.'
		],
		training: {
			heading: 'Formation',
			body: [
				'Selon vos besoins, vous pouvez avoir un entraineur d’emploi qui offre sur place des services d’initiation et de formation à votre nouvel employé.',
				'Cela ne vous coûte rien, et les services commencent dès le premier jour de travail de l’employé. Une telle approche permet de réduire au minimum les perturbations dans la routine de votre entreprise et garantit que, dès le premier jour, l’employé exécutera ses tâches conformément aux normes en place dans l’entreprise.',
				'L’entraineur d’emploi offre à l’employé toutes les formes de soutien dont il a besoin pour répondre à toutes les exigences de l’emploi. Au fur et à mesure que l’employé peut effectuer ses tâches de façon autonome, le moniteur de formation fait progressivement la transition vers un rôle de surveillance et l’employé continue ensuite en travaillant seul sous la supervision de l’employeur.',
				'Au besoin et selon l’entente avec l’employeur, l’AEC offre aussi des services de suivi, afin de garantir un niveau constant de satisfaction.'
			]
		},
		followUp: {
			heading: 'Suivi',
			body: [
				'L’agence d’emploi communautaire vous offre, sans frais, des services de suivi professionnel pour s’assurer du maintien des normes de votre entreprise.',
				'L’entraineur d’emploi professionnel est disponible pour suivre les performances de votre employé par téléphone, Courriel et par des visites sur place.'
			],
			listLead: 'Vous pouvez compter sur notre aide si les problèmes suivants se présentent :',
			list: [
				'changements au niveau des gestionnaires ou des collègues',
				'modifications des exigences de travail',
				'changements au niveau rendement au travail',
				'changements dans le milieu de travail'
			]
		},
		cta: 'Parlons d’embauche'
	},
	jobSeekers: {
		title: 'Clientèle',
		description:
			'Services d’emploi gratuits pour les personnes ayant une déficience intellectuelle ou un traumatisme crânien dans les comtés de Kent, Westmorland et Albert.',
		lead: 'L’AEC offre divers services pour aider les personnes à atteindre leurs objectifs d’emploi. Tous les services sont gratuits.',
		form: { label: 'Formule de demande de services (FR)', file: 'docs/AEC-Formulaire-demande-de-service.pdf' },
		who: {
			heading: 'Qui sont nos clients ?',
			body: 'Personnes présentant un diagnostic de déficience intellectuelle (y compris celles ayant un retard d’apprentissage ou un traumatisme crânien) et qui auraient la possibilité de réussir dans un milieu de travail si elles bénéficiaient d’un soutien à court terme.',
			criteria: []
		},
		location: {
			heading: 'Emplacement des services',
			body: 'Nos services sont offerts à tous les clientes et clients qui habitent la région du sud-est du Nouveau-Brunswick, notamment les comtés de Kent, Westmorland et d’Albert. Les personnes résidant dans ces régions peuvent choisir de recevoir des services à l’endroit où ils habitent.',
			counties: ['Kent', 'Westmorland', 'Albert']
		},
		services: {
			heading: 'Services offerts',
			lead: 'L’AEC offre divers services pour aider les personnes à atteindre leurs objectifs d’emploi. Tous les services sont gratuits.',
			items: [
				{
					title: 'Évaluation professionnelle',
					text: 'Un processus visant à déterminer les forces et les besoins en matière d’emploi.'
				},
				{
					title: 'Conseil d’emploi',
					text: 'Orientation de carrière, techniques d’entrevue, rédaction de curriculum vitae, choix de carrière, etc.'
				},
				{ title: 'Recherche d’emploi', text: 'Présenter les clients aux employeurs potentiels.' },
				{
					title: 'Jumelage d’emploi',
					text: 'Les personnes sont jumelées à un employeur particulier en fonction de leurs compétences, leurs aptitudes et des exigences de l’emploi.'
				},
				{
					title: 'Soutien sur place',
					text: 'Un Entraineur d’emploi donne une formation individuelle sur place. Il s’agit d’un soutien à court terme.'
				},
				{
					title: 'Maintien de l’emploi et supervision',
					text: 'Un processus conçu sur une base individuelle qui permet d’assurer un placement stable et de reconnaître le besoin d’une formation et d’un soutien additionnel.'
				}
			]
		},
		cta: 'Des questions ? Contactez-nous'
	},
	about: {
		title: 'À propos',
		description:
			'Depuis le début des années 1980, l’Agence d’Emploi Communautaire offre des services d’aide à l’emploi dans la région du Grand Moncton.',
		heading: 'Agence d’Emploi Communautaire (AEC)',
		body: [
			'La Community Employment Agency (CEA) est une division de Moncton Employment & Training Services (METS) qui fournit des services d’emploi aux personnes ayant une déficience intellectuelle (y compris celles ayant des difficultés d’apprentissage) et aux personnes ayant subi une lésion cérébrale.',
			'La CEA offre des services d’aide à l’emploi depuis le début des années 1980. En 2003, elle a étendu ses activités au sud-est du Nouveau-Brunswick et a noué des partenariats avec des employeurs pour les aider à répondre à leurs besoins en main-d’œuvre. La CEA collabore tant avec les employeurs qu’avec les particuliers afin de garantir une réussite durable. Tous nos services sont gratuits, aussi bien pour les chercheurs d’emploi que pour les employeurs. La CEA propose ses services dans les deux langues officielles.',
			'Axés sur la réussite, nous offrons des services qui génèrent des résultats positifs à long terme pour les employeurs comme pour les chercheurs d’emploi.'
		],
		stats: [
			{ value: '1980', label: 'Au service du Grand Moncton depuis le début des années 1980' },
			{ value: '2003', label: 'Expansion au sud-est du Nouveau-Brunswick' },
			{ value: '0 $', label: 'Gratuit pour les chercheurs d’emploi et les employeurs' },
			{ value: 'FR · EN', label: 'Services dans les deux langues officielles' }
		],
		avenue: {
			heading: 'Fier membre de la Coopérative avenueNB',
			body: 'Dans le cadre de notre engagement à bâtir une main-d’œuvre inclusive, l’Agence d’Emploi Communautaire est fière d’être l’une des 22 agences membres fondatrices de la Coopérative avenueNB, créée en avril 2022. Au sein de ce réseau collaboratif, notre objectif commun est d’éliminer les obstacles et d’augmenter le taux d’emploi des personnes en situation de handicap au Nouveau-Brunswick.',
			linkLead: 'Pour en savoir plus, visitez'
		},
		teamHeading: 'Notre équipe',
		team: [
			{
				name: 'Joanne Cormier',
				role: 'Responsable du service',
				photo: 'joanne',
				bio: [
					'En tant que gestionnaire de l’Agence D’Emploi Communautaire (AEC), Joanne compte plus de 20 ans d’expérience au sein de Moncton Employment & Training Services, Inc. Au cours de sa carrière, elle a travaillé comme conseillère en services à la personne et a également été gestionnaire du service METS Employment Basics. Joanne possède une vaste expérience et de solides connaissances dans l’accompagnement, la formation et le soutien des personnes ayant un handicap au sein de notre communauté.'
				]
			},
			{
				name: 'Julie Doherty',
				role: 'Coordonnateur de l’emploi',
				photo: 'julie',
				bio: [
					'En tant que développeuse d’emploi pour l’AEC (Agence d’Emploi Communautaire), Julie met en relation les personnes et les employeurs dans le sud-est du Nouveau-Brunswick. Elle travaille en étroite collaboration avec les deux parties afin de répondre aux besoins en matière d’emploi et de soutenir des résultats positifs et durables.',
					'Julie est membre du personnel de Moncton Employment and Training Services, Inc., l’organisme parent de l’AEC, depuis plus de dix ans, ce qui lui apporte une connaissance approfondie de l’organisation dans le cadre de son rôle. Avec plus de 20 ans d’expérience dans le domaine des services à la personne, Julie apporte une passion, un engagement et une énergie inégalés. Elle est particulièrement enthousiaste à l’idée de sensibiliser les employeurs à la valeur de l’embauche de personnes ayant un handicap et de collaborer avec toutes les parties prenantes afin d’assurer une réussite à long terme.'
				]
			},
			{
				name: 'Emily Jeffries',
				role: 'Conseiller en emploi',
				photo: 'emily',
				bio: [
					'En tant que conseillère en emploi pour la Community Employment Agency (CEA), Emily met à profit plus de vingt ans d’expérience dans le secteur des services à la personne, acquis en soutenant des individus au sein de divers services de Moncton Employment & Training Services. Elle accompagne les usagers dans leur démarche d’orientation professionnelle en examinant et en identifiant leurs intérêts, leurs points forts, leurs aptitudes, leurs besoins de soutien et leurs compétences. Elle apporte également son aide, selon les besoins, à toutes les étapes du plan d’action lié à l’emploi. Emily aide les personnes à cerner leurs préférences professionnelles, à explorer différentes options de carrière ainsi que divers types d’emplois.',
					'Son poste actuel de conseillère en emploi lui permet de continuer à tisser des liens professionnels avec les clients, les partenaires et d’autres organismes, tout en travaillant au sein d’une équipe qui partage une vision commune : l’excellence en matière d’emploi pour les personnes en situation de handicap.'
				]
			}
		],
		funding:
			'Financé par le gouvernement du Canada et la province du Nouveau-Brunswick dans le cadre des ententes Canada-Nouveau-Brunswick sur le marché du travail.',
		members: 'Fiers membres de l’ASCE',
		division: 'Une division de METS, Inc.'
	},
	contact: {
		title: 'Contactez',
		description: 'Communiquez avec l’Agence d’Emploi Communautaire à Moncton, au Nouveau-Brunswick.',
		lead: 'Que vous soyez employeur ou chercheur d’emploi, nous serons heureux de vous entendre.',
		form: {
			name: 'Votre nom',
			email: 'Courriel',
			subject: 'Sujet',
			message: 'Votre message',
			required: 'requis',
			submit: 'Envoyer',
			sending: 'Envoi en cours…',
			note: 'Votre message est transmis directement à notre bureau.',
			success: 'Merci — votre message a été envoyé. Nous vous répondrons sous peu.',
			error: 'Désolé, votre message n’a pas pu être envoyé. Veuillez réessayer ou nous écrire directement.'
		},
		officeHeading: 'Nos bureaux'
	},
	privacy: {
		title: 'Politique de confidentialité',
		description: 'Politique de confidentialité du site de l’Agence d’Emploi Communautaire (AEC).',
		sections: [
			{
				body: [
					'Community Employment Agency (CEA) s’engage à protéger votre vie privée. Votre nom, votre adresse, votre adresse électronique et d’autres informations personnelles sont communiqués volontairement via notre formulaire de contact en ligne.',
					'Community Employment Agency (CEA) respecte votre droit à la confidentialité. Nous ne vendons, ne partageons ni ne divulguons jamais à des tiers les informations personnelles recueillies sur notre site. Aucune information médicale personnelle n’est stockée sur ce site web. Toutes les informations transmises à Community Employment Agency (CEA) par l’intermédiaire de ce site sont traitées dans la plus stricte confidentialité.',
					'La plupart des sites web recueillent certaines informations sur leurs visiteurs afin d’établir des statistiques : nombre de visiteurs mensuels, pages les plus et les moins consultées, problèmes éventuels d’affichage de certaines pages, etc. Pour répondre à ce type de questions, Community Employment Agency (CEA) collecte également certaines informations de base sur ses visiteurs.',
					'Veuillez toutefois noter que Community Employment Agency (CEA) ne cherche pas à identifier personnellement ses utilisateurs. Une telle démarche serait non seulement difficile à mettre en œuvre, mais aussi tout à fait inutile. Ce qui nous intéresse, ce sont les statistiques globales concernant notre audience. Les données cumulées reflétant la fréquentation de notre site sont essentielles pour attirer des annonceurs — dont le soutien est vital pour le site — et pour vérifier si notre serveur web parvient à gérer l’afflux d’une audience en constante augmentation.',
					'Quelles informations Community Employment Agency (CEA) recueille-t-elle donc sur ses visiteurs ? À chaque visite, notre serveur web enregistre plusieurs détails (lorsqu’ils sont disponibles), notamment l’adresse IP de l’ordinateur du visiteur et/ou de son fournisseur d’accès à Internet, le nom de domaine et le pays d’origine de cet ordinateur, son système d’exploitation ainsi que le type de navigateur web utilisé.',
					'Outre les statistiques collectées par notre propre serveur web, les agences de publicité tierces avec lesquelles nous collaborons peuvent également recueillir certaines informations par le biais de bannières publicitaires.'
				]
			},
			{
				heading: 'Publicités de tiers',
				body: [
					'Nous sommes susceptibles de faire appel à des régies publicitaires tierces pour diffuser des annonces lors de votre visite sur notre site. Ces entreprises peuvent utiliser des informations (à l’exclusion de votre nom, adresse, adresse e-mail ou numéro de téléphone) relatives à vos visites sur ce site et sur d’autres sites afin de vous proposer, sur ce site ou ailleurs, des publicités pour des produits et services susceptibles de vous intéresser.'
				]
			},
			{
				heading: 'Cookies tiers',
				body: [
					'Lors de la diffusion de publicités sur ce site, notre annonceur tiers peut placer ou reconnaître un « cookie » unique dans votre navigateur.',
					'Si vous ne souhaitez pas que la Community Employment Agency (CEA) conserve la moindre trace de votre visite sur notre site — bien que notre politique consiste à ne pas identifier personnellement les utilisateurs, mais uniquement à recueillir des informations globales et cumulées sur nos visiteurs —, nous vous suggérons d’utiliser un service de navigation anonyme tel que Anonymizer.com. De tels services dissimulent généralement au Web toutes les informations concernant des utilisateurs spécifiques.'
				]
			}
		]
	}
};

export const content: Record<Lang, Content> = { en, fr };
