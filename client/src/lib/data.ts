import { Principle, AnalysisResult, IssueType } from './types';

export const MOCK_CATEGORIES = [
  "Sovereign Rights of the People",
  "Purpose of Governance",
  "Delegated Authority & Consent",
  "Limits of Delegated Power",
  "Moral Law, Justice & Use of Force",
  "Property, Economy & No Legal Plunder",
  "Duty, Responsibility & Virtue of Free People",
  "Local Sovereignty & Decentralized Power",
  "Patterns of Oppression & Governance Abuse",
  "Restoration of the People's Authority",
  "The Represent Model of Governance"
];

export const PRINCIPLES: Principle[] = [
  // Category 1: Sovereign Rights of the People
  { id: 'P-001', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Pre-existing Rights', description: 'Rights exist prior to any institution or government and are inseparable from the individual human being.' },
  { id: 'P-002', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Divine Origin of Rights', description: 'Rights are endowed by God—the Creator of life—and do not originate from governments or man-made systems.' },
  { id: 'P-003', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Unalterable Rights', description: 'No majority, no government, and no institution has legitimate authority to alter, limit, or redefine God-given rights.' },
  { id: 'P-004', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Unalienable Rights', description: 'Human rights are unalienable; they cannot be surrendered, transferred, sold, or removed by any earthly power.' },
  { id: 'P-005', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Protection Not Creation', description: 'All legitimate governance must be built to protect human rights, not create them.' },
  { id: 'P-006', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Equality of Rights', description: 'Rights are equal in all people; no class, elite, race, leader, or institution has greater rights than any other.' },
  { id: 'P-007', category: 'Sovereign Rights of the People', weight: 1.0, name: 'No Licensing of Rights', description: 'Any system that claims to grant, manage, or license rights places itself above God and is therefore illegitimate.' },
  { id: 'P-008', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Liberty as Birthright', description: 'Liberty is a birthright, not a privilege granted by rulers.' },
  { id: 'P-009', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Consent of the Governed', description: 'No person or body can morally exercise authority over another except by that person\'s consent.' },
  { id: 'P-010', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Sacred Freedoms', description: 'Freedom of conscience, thought, belief, and speech are sacred rights that originate from God and cannot be legislated away.' },
  { id: 'P-011', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Inherent Human Dignity', description: 'Human dignity is inherent—not awarded by governments—and must remain above state control.' },
  { id: 'P-012', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Moral Legitimacy', description: 'Any government or authority that violates unalienable rights loses its moral legitimacy.' },
  { id: 'P-013', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Personal Sovereignty', description: 'Personal sovereignty is an extension of divine order—each human being answers first to God, then to conscience, then to just civil order.' },
  { id: 'P-014', category: 'Sovereign Rights of the People', weight: 1.0, name: 'No Subjugation', description: 'No person is born subject to another; all forms of human ownership, supremacy, or subjugation are violations of natural law.' },
  { id: 'P-015', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Individual Rights', description: 'Rights are not “collective”; they are individual. Groups do not possess rights—people do.' },
  { id: 'P-016', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Supremacy of Rights', description: 'No treaty, foreign law, social contract, or political agreement can override human rights.' },

  // Category 2: Purpose of Governance
  { id: 'P-017', category: 'Purpose of Governance', weight: 0.9, name: 'Sole Purpose', description: 'The only legitimate purpose of governance is to secure and protect God-given rights.' },
  { id: 'P-018', category: 'Purpose of Governance', weight: 0.9, name: 'Organized Protection', description: 'Governance exists to provide organized protection of life, liberty, and property—nothing more.' },
  { id: 'P-019', category: 'Purpose of Governance', weight: 0.9, name: 'Accountability', description: 'Governance must operate by the consent of the people and remain permanently accountable to them.' },
  { id: 'P-020', category: 'Purpose of Governance', weight: 0.9, name: 'Instrument of People', description: 'Governance is an instrument created by the people; it holds no inherent power of its own.' },
  { id: 'P-021', category: 'Purpose of Governance', weight: 0.9, name: 'Delegated Authority Only', description: 'No governance structure may act without just authority delegated by the people.' },
  { id: 'P-022', category: 'Purpose of Governance', weight: 0.9, name: 'Individual Moral Rights', description: 'Governance may only do what individual people have a moral right to do.' },
  { id: 'P-023', category: 'Purpose of Governance', weight: 0.9, name: 'Usurpation of Power', description: 'Any power used by governance that does not originate from the people is usurpation.' },
  { id: 'P-024', category: 'Purpose of Governance', weight: 0.9, name: 'Defensive Role', description: 'The proper role of governance is defensive, not aggressive—it may prevent or punish injustice but must never commit injustice.' },
  { id: 'P-025', category: 'Purpose of Governance', weight: 0.9, name: 'No Social Engineering', description: 'Governance must never attempt to manage, direct, control, or redesign society; doing so exceeds its moral purpose.' },
  { id: 'P-026', category: 'Purpose of Governance', weight: 0.9, name: 'Moral Neutrality', description: 'Governance must remain morally neutral in voluntary choices among peaceful people; its role is protection, not social engineering.' },
  { id: 'P-027', category: 'Purpose of Governance', weight: 0.9, name: 'Servant Not Master', description: 'Any governance that attempts to provide for the people, rather than protect them, becomes a master instead of a servant.' },
  { id: 'P-028', category: 'Purpose of Governance', weight: 0.9, name: 'Limited Governance', description: 'Good governance is measured not by how much it does, but by how strictly it stays within its proper limits.' },
  { id: 'P-029', category: 'Purpose of Governance', weight: 0.9, name: 'Obedience to Moral Law', description: 'The legitimacy of governance depends entirely on its obedience to higher moral law.' },
  { id: 'P-030', category: 'Purpose of Governance', weight: 0.9, name: 'Service to Freedom', description: 'Governance must exist to serve free people; if it diminishes freedom, it betrays its purpose.' },
  { id: 'P-031', category: 'Purpose of Governance', weight: 0.9, name: 'Simplicity and Limits', description: 'Governance must remain simple and limited in order to remain just and accountable.' },

  // Category 3: Delegated Authority & Consent
  { id: 'P-032', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Origin of Authority', description: 'All just authority originates in the people; governance possesses only what is delegated to it.' },
  { id: 'P-033', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Limits of Delegation', description: 'Authority delegated cannot exceed the authority held by the individual—no one can delegate a power they do not personally possess.' },
  { id: 'P-034', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Temporary Trust', description: 'Delegation of authority is a temporary trust—not a transfer of sovereignty.' },
  { id: 'P-035', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Control and Review', description: 'Power loaned to governance must always remain under the control and review of the people.' },
  { id: 'P-036', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Continuous Consent', description: 'Governance must be continuously consented to by the people—not only at elections but at all times.' },
  { id: 'P-037', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Voluntary Consent', description: 'Consent must be voluntary; coerced submission is not consent and produces illegitimate authority.' },
  { id: 'P-038', category: 'Delegated Authority & Consent', weight: 0.9, name: 'True Representation', description: 'Representation must reflect the will of the people, not override it.' },
  { id: 'P-039', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Dependent Authority', description: 'No agent of governance may claim authority independent of the people.' },
  { id: 'P-040', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Fiduciary Trust', description: 'Governance is a fiduciary trust; those who administer it must act solely on behalf of those who delegate authority.' },
  { id: 'P-041', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Adversarial Governance', description: 'When governance acts without the consent of the governed, it becomes an adversary of the people and violates natural law.' },
  { id: 'P-042', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Specific Delegation', description: 'Delegation of authority must always be specific and limited, not assumed or implied.' },
  { id: 'P-043', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Void Authority', description: 'Any claim of authority beyond rightful delegation is null and void.' },
  { id: 'P-044', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Transparency', description: 'Governance must operate openly and transparently so that delegation remains accountable.' },
  { id: 'P-045', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Right to Withdraw', description: 'The people have the unchallengeable right to withdraw or redirect delegated authority at any time.' },

  // Category 4: Limits of Delegated Power
  { id: 'P-046', category: 'Limits of Delegated Power', weight: 0.95, name: 'Restrained Power', description: 'Delegated power must always be restrained—unrestricted power leads to tyranny.' },
  { id: 'P-047', category: 'Limits of Delegated Power', weight: 0.95, name: 'No Control of Protected', description: 'Governance must never control what it is only meant to protect.' },
  { id: 'P-048', category: 'Limits of Delegated Power', weight: 0.95, name: 'Express Delegation', description: 'No level of governance may assume powers not expressly delegated to it.' },
  { id: 'P-049', category: 'Limits of Delegated Power', weight: 0.95, name: 'Distributed Power', description: 'Governance must not centralize power; power must remain distributed to prevent domination.' },
  { id: 'P-050', category: 'Limits of Delegated Power', weight: 0.95, name: 'Moral Law Supremacy', description: 'Governance must never violate moral law, even if commanded by majority vote or emergency.' },
  { id: 'P-051', category: 'Limits of Delegated Power', weight: 0.95, name: 'Emergency Limits', description: 'Emergency powers must never override rights.' },
  { id: 'P-052', category: 'Limits of Delegated Power', weight: 0.95, name: 'Invalid Laws', description: 'Any law that violates rights is invalid and must not be obeyed.' },
  { id: 'P-053', category: 'Limits of Delegated Power', weight: 0.95, name: 'No Thought Control', description: 'Governance has no right to control thought, belief, communication, movement, or peaceful association.' },
  { id: 'P-054', category: 'Limits of Delegated Power', weight: 0.95, name: 'Privacy', description: 'Privacy is essential to freedom; governance has no authority to monitor citizens without due cause.' },
  { id: 'P-055', category: 'Limits of Delegated Power', weight: 0.95, name: 'No Compulsion', description: 'Governance must never compel speech, belief, medical decisions or bodily compliance.' },
  { id: 'P-056', category: 'Limits of Delegated Power', weight: 0.95, name: 'Safety vs Freedom', description: 'Safety cannot be used as a justification to eliminate freedom.' },
  { id: 'P-057', category: 'Limits of Delegated Power', weight: 0.95, name: 'Peaceful Action', description: 'Governance cannot lawfully prevent peaceful moral action.' },
  { id: 'P-058', category: 'Limits of Delegated Power', weight: 0.95, name: 'Clear Laws', description: 'Laws must be few, clear, and just—complex law is a tool of control.' },
  { id: 'P-059', category: 'Limits of Delegated Power', weight: 0.95, name: 'Resistance to Excess', description: 'When delegated power exceeds limits, it must be resisted.' },

  // Category 5: Moral Law, Justice & Use of Force
  { id: 'P-060', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Alignment with Moral Law', description: 'All human law must align with moral law; when law contradicts morality, it becomes corruption, not justice.' },
  { id: 'P-061', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Purpose of Law', description: 'The purpose of law is not to control people but to prevent and punish injustice.' },
  { id: 'P-062', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Defensive Force Only', description: 'No person or governance body may initiate force—force may only be used defensively.' },
  { id: 'P-063', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Immoral Laws Illegal', description: 'Any law that requires immoral action is itself illegal and must not be enforced.' },
  { id: 'P-064', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Compelled Wrongdoing', description: 'No person may be compelled to support or participate in wrongdoing by command of governance or majority vote.' },
  { id: 'P-065', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Imposed Beliefs', description: 'Force must never be used to impose belief, ideology, or political will onto others.' },
  { id: 'P-066', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Unlawful Coercion', description: 'Coercion disguised as law remains coercion and is unlawful.' },
  { id: 'P-067', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Equal Treatment', description: 'Justice requires equal treatment before the law; there can be no favoritism or political exemptions.' },
  { id: 'P-068', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Punishment Limits', description: 'Punishment must be applied only to those who commit aggression or injustice; peaceful behavior must never be criminalized.' },
  { id: 'P-069', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Social Engineering Law', description: 'Law cannot rightfully enforce charity, equality of outcome, or social change—justice protects rights, it does not create policies.' },
  { id: 'P-070', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Objective Law', description: 'Law must be objective, predictable, and rooted in truth; arbitrary enforcement is a form of tyranny.' },
  { id: 'P-071', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Judging the Law', description: 'The people retain the right to judge the justice of law itself—not only the actions of individuals.' },
  { id: 'P-072', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Victimless Crimes', description: 'Governance must never create crimes without victims; victimless actions are outside its moral jurisdiction.' },

  // Category 6: Property, Economy & No Legal Plunder
  { id: 'P-073', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Property Rights', description: 'The right to property is inseparable from the right to life and liberty.' },
  { id: 'P-074', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Ownership of Labor', description: 'What a person produces through honest labor rightfully belongs to them alone.' },
  { id: 'P-075', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'No Unconsented Taking', description: 'No person or institution may take the property of another without consent—this includes governance.' },
  { id: 'P-076', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Seizure Limits', description: 'Property cannot be seized, redistributed, or controlled by governance except as a just consequence of crime or contract violation.' },
  { id: 'P-077', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'No Forced Charity', description: 'Forced charity is not charity—it is theft disguised as compassion.' },
  { id: 'P-078', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Economic Freedom', description: 'Economic freedom requires voluntary exchange; no one may be compelled to fund the desires of others.' },
  { id: 'P-079', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'No Legal Plunder', description: 'Legal plunder—using law to take property from one person to give to another—is immoral and unlawful.' },
  { id: 'P-080', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Limited Taxation', description: 'Taxation must never exceed what is necessary to perform the strictly limited functions authorized by the people.' },
  { id: 'P-081', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Responsibility and Prosperity', description: 'A society that rewards idleness or punishes productivity destroys personal responsibility and prosperity.' },
  { id: 'P-082', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'True Prosperity', description: 'True prosperity is created by free individuals through productive work—not by governance programs.' },
  { id: 'P-083', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Sound Money', description: 'Sound money is essential to freedom; manipulation of money by governance is economic tyranny.' },
  { id: 'P-084', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Free Markets', description: 'No governance body has the authority to control markets, dictate prices, or interfere with voluntary trade.' },
  { id: 'P-085', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Public Funds Usage', description: 'Public funds must be used only for legitimate protective functions—not for redistribution, favoritism, or foreign gifting.' },

  // Category 7: Duty, Responsibility & Virtue of Free People
  { id: 'P-086', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Personal Responsibility', description: 'Freedom requires personal responsibility; no free society can survive without it.' },
  { id: 'P-087', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Moral Accountability', description: 'Every person is morally accountable for their own choices and outcomes.' },
  { id: 'P-088', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'No Claim on Others', description: 'No one has a claim on the life, labor, or property of another.' },
  { id: 'P-089', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Self-Reliance', description: 'Self-reliance is essential to liberty; dependence breeds servitude.' },
  { id: 'P-090', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Moral Preservation', description: 'A moral people, not laws alone, preserve freedom.' },
  { id: 'P-091', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Civic Duty', description: 'Civic duty belongs to everyone—freedom demands participation, not spectatorship.' },
  { id: 'P-092', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Eternal Vigilance', description: 'Eternal vigilance is required to prevent tyranny; people must monitor power constantly.' },
  { id: 'P-093', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Courage Against Oppression', description: 'Cowardice invites oppression; courage is required to resist injustice.' },
  { id: 'P-094', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Defense of Truth', description: 'The truth must be defended even when it is unpopular—especially then.' },
  { id: 'P-095', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Principle Over Prosperity', description: 'Prosperity must never replace principle; comfort is the enemy of courage.' },
  { id: 'P-096', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Guarding Power', description: 'Free people do not beg for power—they guard it.' },
  { id: 'P-097', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Virtue and Freedom', description: 'A nation that abandons virtue will lose freedom, even if it still has laws.' },
  { id: 'P-098', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Character Over Corruption', description: 'A free society must choose character over corruption, truth over propaganda, and duty over ease.' },

  // Category 8: Local Sovereignty & Decentralized Power
  { id: 'P-099', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Local Control', description: 'All authority begins with the people and must remain under their direct control at the local level.' },
  { id: 'P-100', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Subsidiarity', description: 'The smallest and most local governing unit capable of resolving an issue should handle it—never a distant authority.' },
  { id: 'P-101', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Resistance to Centralization', description: 'Centralization of power is a threat to liberty and must always be resisted.' },
  { id: 'P-102', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Local Self-Governance', description: 'Local self-governance is superior to national or global control because it keeps power accountable to the people it affects.' },
  { id: 'P-103', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'No Central Overrule', description: 'No central authority has the right to overrule local decisions made by the people unless rights are being violated.' },
  { id: 'P-104', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Service of State', description: 'State, provincial, or regional governance exists to serve local communities—not to dominate them.' },
  { id: 'P-105', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Subordinate Nation', description: 'National government must be subordinate to the people and remain limited to strictly defined functions.' },
  { id: 'P-106', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'No Foreign Delegation', description: 'No level of governance may delegate authority to foreign or unelected global institutions.' },
  { id: 'P-107', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Unalienable Self-Governance', description: 'The people retain the permanent and unalienable right to self-governance, regardless of any political agreement or union.' },
  { id: 'P-108', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Decentralized Accountability', description: 'When governance is decentralized, accountability increases and corruption decreases.' },
  { id: 'P-109', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Dispersion of Power', description: 'Concentration of decision-making power is the foundation of tyranny; dispersion of power is the foundation of liberty.' },

  // Category 9: Patterns of Oppression & Governance Abuse
  { id: 'P-110', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'False Benevolence', description: 'Tyranny begins when governance claims power “for the good of the people” while violating their rights.' },
  { id: 'P-111', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Illegitimate Authority', description: 'Any authority that places itself above the people becomes illegitimate and dangerous.' },
  { id: 'P-112', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Gradual Erosion', description: 'Rights are most often lost gradually through small violations justified as “temporary” or “necessary.”' },
  { id: 'P-113', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Emergency Tyranny', description: 'Emergency powers are the fastest path to tyranny; they must never override rights.' },
  { id: 'P-114', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Censorship', description: 'Censorship is always used to protect authority, not truth.' },
  { id: 'P-115', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Propaganda', description: 'Propaganda replaces truth in corrupt societies; emotional manipulation replaces logic.' },
  { id: 'P-116', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Fear of Transparency', description: 'A government that fears transparency is already at war with its people.' },
  { id: 'P-117', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Information Control', description: 'Control of information is control of the people.' },
  { id: 'P-118', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Punishing Dissent', description: 'When questioning authority is punished, authority has become criminal.' },
  { id: 'P-119', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Manufactured Crises', description: 'False crises are often manufactured to justify permanent increases in state power.' },
  { id: 'P-120', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Forced Compliance', description: 'Forced compliance—medical, financial, ideological, or digital—is a violation of human sovereignty.' },
  { id: 'P-121', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Duty to Resist', description: 'When law becomes a tool of power instead of justice, resistance becomes a moral duty.' },
  { id: 'P-122', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Systemic Theft', description: 'A system that permits “legal plunder” becomes a system of organized theft.' },
  { id: 'P-123', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Division for Control', description: 'All oppressive regimes divide the people against each other to maintain control.' },
  { id: 'P-124', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Disguised Tyranny', description: 'Tyranny always disguises itself as safety, equality, progress, or moral virtue.' },

  // Category 10: Restoration of the People's Authority
  { id: 'P-125', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Correction of Governance', description: 'When governance violates rights, it loses legitimacy and must be corrected by the people.' },
  { id: 'P-126', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Right to Reform', description: 'The people have the absolute right to reform, limit, or abolish any governing structure that becomes destructive to liberty.' },
  { id: 'P-127', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Restoring Purpose', description: 'Restoring liberty begins with reasserting the original purpose of governance: the protection of rights only.' },
  { id: 'P-128', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Repeal of Injustice', description: 'Unjust laws must be repealed; lawful resistance begins by refusing to enforce or comply with injustice.' },
  { id: 'P-129', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Decentralization Cure', description: 'Decentralization is the cure for oppression—power must be returned to the local level and ultimately to the people.' },
  { id: 'P-130', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Restoring Truth', description: 'Truth must be restored to public life—propaganda must be exposed and removed from governance.' },
  { id: 'P-131', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Transparent Authority', description: 'All public authority must be made transparent and accountable—hidden power is corrupt power.' },
  { id: 'P-132', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Fixed Limits', description: 'Governance must be bound by fixed moral and constitutional limits that cannot be violated by emergency or majority rule.' },
  { id: 'P-133', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Economic Restoration', description: 'Economies must be freed from centralized control; prosperity must be restored through voluntary exchange and labor.' },
  { id: 'P-134', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Sound Money Protection', description: 'Sound money and private property must be protected to prevent economic enslavement.' },
  { id: 'P-135', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Reclaiming Voice', description: 'The people must reclaim their voice through lawful, verifiable voting and direct civic participation.' },
  { id: 'P-136', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Non-Negotiable Rights', description: 'Rights must be non-negotiable in law—codified protection must prevent future abuses of power.' },
  { id: 'P-137', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'No Unelected Governance', description: 'No unelected authority—foreign or domestic—may ever govern a free people.' },
  { id: 'P-138', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'National Sovereignty', description: 'National sovereignty must never be surrendered to global organizations or treaties that violate rights.' },
  { id: 'P-139', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Moral Courage', description: 'Restoration is not achieved through violence—but through moral courage, unity, and lawful reclamation of authority.' },
  { id: 'P-140', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Future Vigilance', description: 'Future generations must be trained to recognize tyranny early so liberty never again falls to corruption.' },

  // Category 11: The Represent Model of Governance
  { id: 'P-141', category: 'The Represent Model of Governance', weight: 0.9, name: 'People as Authority', description: 'The people are the permanent authority in governance; all officials are temporary facilitators of their will.' },
  { id: 'P-142', category: 'The Represent Model of Governance', weight: 0.9, name: 'Continuous Governance', description: 'Governance must be continuous—not episodic—and reflect the ongoing will of the people.' },
  { id: 'P-143', category: 'The Represent Model of Governance', weight: 0.9, name: 'Accountable Representation', description: 'Representation must be verifiable, accountable, and recallable at any time—not only at elections.' },
  { id: 'P-144', category: 'The Represent Model of Governance', weight: 0.9, name: 'Principled Decisions', description: 'Governance decisions must be rooted in first principles—not emotional manipulation, propaganda, or party loyalty.' },
  { id: 'P-145', category: 'The Represent Model of Governance', weight: 0.9, name: 'Traceable Consent', description: 'Every public decision must be traceable to the consent of the governed through transparent civic mechanisms.' },
  { id: 'P-146', category: 'The Represent Model of Governance', weight: 0.9, name: 'Identity Protection', description: 'Identity in governance must be protected from fraud; only real verified people may participate in public authority.' },
  { id: 'P-147', category: 'The Represent Model of Governance', weight: 0.9, name: 'Digital Sovereignty', description: 'Digital governance must defend sovereignty—technology must serve freedom, not control.' },
  { id: 'P-148', category: 'The Represent Model of Governance', weight: 0.9, name: 'Transparent Process', description: 'All public processes must be transparent—secrecy is the enemy of lawful governance.' },
  { id: 'P-149', category: 'The Represent Model of Governance', weight: 0.9, name: 'Locally Anchored', description: 'Governance must be locally anchored before nationalized, ensuring power never drifts away from the people.' },
  { id: 'P-150', category: 'The Represent Model of Governance', weight: 0.9, name: 'Respect for Choice', description: 'Good governance respects freedom of choice—it does not require uniformity, only mutual non-aggression.' },
  { id: 'P-151', category: 'The Represent Model of Governance', weight: 0.9, name: 'Challengeable Power', description: 'Public power must always be provable, reviewable, and challengeable by the people.' },
  { id: 'P-152', category: 'The Represent Model of Governance', weight: 0.9, name: 'No Forced Compliance', description: 'No system may force compliance in order to participate in society; coercion is incompatible with legitimate governance.' },
  { id: 'P-153', category: 'The Represent Model of Governance', weight: 0.9, name: 'Jurisdiction of Truth', description: 'Truth must have jurisdiction in governance; censorship is incompatible with public authority.' },
  { id: 'P-154', category: 'The Represent Model of Governance', weight: 0.9, name: 'Civic Education', description: 'A free people must be educated in how to govern themselves; civic truth must be continuously taught.' },
  { id: 'P-155', category: 'The Represent Model of Governance', weight: 0.9, name: 'Self-Governance', description: 'The highest form of governance is self-governance, and civic systems exist to support—not replace—human sovereignty.' }
];

export async function runMockAnalysis(title: string, text: string, issueType: IssueType): Promise<AnalysisResult> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Randomly pick some principles to be violated, partially violated, or aligned
  const shuffled = [...PRINCIPLES].sort(() => 0.5 - Math.random());
  
  // Select 2-3 violated
  const violated = shuffled.slice(0, 2).map(p => ({
    principleId: p.id,
    name: p.name,
    status: 'Violated' as const,
    explanation: `The text directly contradicts ${p.name} by attempting to override established rights.`
  }));

  // Select 1-2 partially violated
  const partiallyViolated = shuffled.slice(2, 4).map(p => ({
    principleId: p.id,
    name: p.name,
    status: 'Partially Violated' as const,
    explanation: `While not an explicit violation, the language regarding ${p.name} is vague and open to abuse.`
  }));

  // Select 2-3 aligned (Supported)
  const aligned = shuffled.slice(4, 7).map(p => ({
    principleId: p.id,
    name: p.name,
    status: 'Aligned' as const,
    explanation: `The text explicitly upholds ${p.name} by ensuring clear limits and protections.`
  }));

  // Combine all findings
  const flaggedPrinciples = [...violated, ...partiallyViolated, ...aligned];

  // Calculate mock scores for categories based on the "findings"
  const categoryScores = MOCK_CATEGORIES.map(cat => {
    // Default high score
    let score = 85 + Math.floor(Math.random() * 15); 
    
    // Penalize if category has violations
    const catViolations = violated.filter(v => {
      const principle = PRINCIPLES.find(p => p.id === v.principleId);
      return principle?.category === cat;
    });
    
    if (catViolations.length > 0) score -= 40;
    
    return {
      category: cat,
      score: Math.max(0, Math.min(100, score))
    };
  });

  // Determine verdict
  let overallVerdict: 'Aligned' | 'At Risk' | 'Violating' = 'Aligned';
  if (violated.length > 0) overallVerdict = 'Violating';
  else if (partiallyViolated.length > 0) overallVerdict = 'At Risk';

  return {
    overallVerdict,
    summary: `The analysis of "${title}" indicates ${overallVerdict === 'Violating' ? 'critical issues' : overallVerdict === 'At Risk' ? 'potential concerns' : 'full alignment'} with the Foundations of Proper Human Governance. ${flaggedPrinciples.length} principles were flagged for review.`,
    categoryScores,
    flaggedPrinciples,
    reasoning: `Sentinel evaluated this text against 155 governance principles. Key alignment was found in areas of ${aligned[0]?.name || 'general rights'}, but significant violations regarding ${violated[0]?.name || 'specific limitations'} were detected. The text requires revision to ensure full compliance with the Sovereign Rights of the People.`
  };
}
