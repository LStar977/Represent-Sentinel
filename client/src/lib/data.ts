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
  { id: 'P-001', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Pre-existing Rights', description: 'Rights exist prior to any institution or government and are inseparable from the individual human being.', explanation: 'Rights are part of human existence itself and do not depend on legal recognition. Laws may acknowledge rights but do not create them.' },
  { id: 'P-002', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Divine Origin of Rights', description: 'Rights are endowed by God—the Creator of life—and do not originate from governments or man-made systems.', explanation: 'Because rights come from a higher authority than human institutions, no government has legitimate power to grant or remove them.' },
  { id: 'P-003', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Unalterable Rights', description: 'No majority, no government, and no institution has legitimate authority to alter, limit, or redefine God-given rights.', explanation: 'Moral truth is not determined by public opinion or political power; rights cannot be changed by vote or decree.' },
  { id: 'P-004', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Unalienable Rights', description: 'Human rights are unalienable; they cannot be surrendered, transferred, sold, or removed by any earthly power.', explanation: 'A person cannot lose their rights or give them away—they remain even if violated.' },
  { id: 'P-005', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Protection Not Creation', description: 'All legitimate governance must be built to protect human rights, not create them.', explanation: 'Governance exists to defend rights—not to manage or control them.' },
  { id: 'P-006', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Equality of Rights', description: 'Rights are equal in all people; no class, elite, race, leader, or institution has greater rights than any other.', explanation: 'No person is born with authority over another.' },
  { id: 'P-007', category: 'Sovereign Rights of the People', weight: 1.0, name: 'No Licensing of Rights', description: 'Any system that claims to grant, manage, or license rights places itself above God and is therefore illegitimate.', explanation: 'Governments that act as if rights are privileges become tyrannies.' },
  { id: 'P-008', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Liberty as Birthright', description: 'Liberty is a birthright, not a privilege granted by rulers.', explanation: 'Freedom belongs to every human being naturally and does not require permission.' },
  { id: 'P-009', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Consent of the Governed', description: 'No person or body can morally exercise authority over another except by that person\'s consent.', explanation: 'Just authority must always be voluntary, rooted in consent—not coercion.' },
  { id: 'P-010', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Sacred Freedoms', description: 'Freedom of conscience, thought, belief, and speech are sacred rights that originate from God and cannot be legislated away.', explanation: 'These freedoms are essential to truth and human dignity; no government has jurisdiction over them.' },
  { id: 'P-011', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Inherent Human Dignity', description: 'Human dignity is inherent—not awarded by governments—and must remain above state control.', explanation: 'Human worth is not conditional; governance must never treat people as property.' },
  { id: 'P-012', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Moral Legitimacy', description: 'Any government or authority that violates unalienable rights loses its moral legitimacy.', explanation: 'When governance turns against rights, it becomes lawless and corrupt.' },
  { id: 'P-013', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Personal Sovereignty', description: 'Personal sovereignty is an extension of divine order—each human being answers first to God, then to conscience, then to just civil order.', explanation: 'No man-made authority outranks moral agency.' },
  { id: 'P-014', category: 'Sovereign Rights of the People', weight: 1.0, name: 'No Subjugation', description: 'No person is born subject to another; all forms of human ownership, supremacy, or subjugation are violations of natural law.', explanation: 'Slavery and forced subordination are always immoral.' },
  { id: 'P-015', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Individual Rights', description: 'Rights are not “collective”; they are individual. Groups do not possess rights—people do.', explanation: 'Rights belong to individuals equally and cannot be denied by group identity or political classification.' },
  { id: 'P-016', category: 'Sovereign Rights of the People', weight: 1.0, name: 'Supremacy of Rights', description: 'No treaty, foreign law, social contract, or political agreement can override human rights.', explanation: 'Rights are superior to agreements between institutions and cannot be negotiated away.' },

  // Category 2: Purpose of Governance
  { id: 'P-017', category: 'Purpose of Governance', weight: 0.9, name: 'Sole Purpose', description: 'The only legitimate purpose of governance is to secure and protect God-given rights.', explanation: 'Governance has no other moral purpose; if it does anything else, it becomes destructive.' },
  { id: 'P-018', category: 'Purpose of Governance', weight: 0.9, name: 'Organized Protection', description: 'Governance exists to provide organized protection of life, liberty, and property—nothing more.', explanation: 'The role of governance is defensive, not controlling or managerial.' },
  { id: 'P-019', category: 'Purpose of Governance', weight: 0.9, name: 'Accountability', description: 'Governance must operate by the consent of the people and remain permanently accountable to them.', explanation: 'All authority originates with the people and must remain under their control.' },
  { id: 'P-020', category: 'Purpose of Governance', weight: 0.9, name: 'Instrument of People', description: 'Governance is an instrument created by the people; it holds no inherent power of its own.', explanation: 'The people are the source of all power—government merely administers what is delegated.' },
  { id: 'P-021', category: 'Purpose of Governance', weight: 0.9, name: 'Delegated Authority Only', description: 'No governance structure may act without just authority delegated by the people.', explanation: 'Power not delegated is usurpation and has no legitimacy.' },
  { id: 'P-022', category: 'Purpose of Governance', weight: 0.9, name: 'Individual Moral Rights', description: 'Governance may only do what individual people have a moral right to do.', explanation: 'Since individuals cannot rightfully steal, coerce, or dominate, neither can government.' },
  { id: 'P-023', category: 'Purpose of Governance', weight: 0.9, name: 'Usurpation of Power', description: 'Any power used by governance that does not originate from the people is usurpation.', explanation: 'Assumed power is stolen power.' },
  { id: 'P-024', category: 'Purpose of Governance', weight: 0.9, name: 'Defensive Role', description: 'The proper role of governance is defensive, not aggressive—it may prevent or punish injustice but must never commit injustice.', explanation: 'Government may not initiate harm; it may only act to stop wrongdoing.' },
  { id: 'P-025', category: 'Purpose of Governance', weight: 0.9, name: 'No Social Engineering', description: 'Governance must never attempt to manage, direct, control, or redesign society; doing so exceeds its moral purpose.', explanation: 'Social engineering is a form of tyranny that violates free will.' },
  { id: 'P-026', category: 'Purpose of Governance', weight: 0.9, name: 'Moral Neutrality', description: 'Governance must remain morally neutral in voluntary choices among peaceful people; its role is protection, not social engineering.', explanation: 'As long as no rights are violated, people must be free to live differently.' },
  { id: 'P-027', category: 'Purpose of Governance', weight: 0.9, name: 'Servant Not Master', description: 'Any governance that attempts to provide for the people, rather than protect them, becomes a master instead of a servant.', explanation: 'When people depend on government for their needs, they lose freedom.' },
  { id: 'P-028', category: 'Purpose of Governance', weight: 0.9, name: 'Limited Governance', description: 'Good governance is measured not by how much it does, but by how strictly it stays within its proper limits.', explanation: 'A government that grows beyond its limits becomes an oppressor.' },
  { id: 'P-029', category: 'Purpose of Governance', weight: 0.9, name: 'Obedience to Moral Law', description: 'The legitimacy of governance depends entirely on its obedience to higher moral law.', explanation: 'No law or policy is valid if it violates natural and moral law.' },
  { id: 'P-030', category: 'Purpose of Governance', weight: 0.9, name: 'Service to Freedom', description: 'Governance must exist to serve free people; if it diminishes freedom, it betrays its purpose.', explanation: 'Any restriction of liberty must be rejected, no matter how it is justified.' },
  { id: 'P-031', category: 'Purpose of Governance', weight: 0.9, name: 'Simplicity and Limits', description: 'Governance must remain simple and limited in order to remain just and accountable.', explanation: 'Complex government enables corruption by hiding abuse.' },

  // Category 3: Delegated Authority & Consent
  { id: 'P-032', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Origin of Authority', description: 'All just authority originates in the people; governance possesses only what is delegated to it.', explanation: 'Government has no power of its own—it only uses power temporarily assigned to it by the people.' },
  { id: 'P-033', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Limits of Delegation', description: 'Authority delegated cannot exceed the authority held by the individual—no one can delegate a power they do not personally possess.', explanation: 'Since individuals cannot rightfully commit immoral acts, they cannot authorize government to do so.' },
  { id: 'P-034', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Temporary Trust', description: 'Delegation of authority is a temporary trust—not a transfer of sovereignty.', explanation: 'The people always remain the ultimate authority; sovereignty is never surrendered.' },
  { id: 'P-035', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Control and Review', description: 'Power loaned to governance must always remain under the control and review of the people.', explanation: 'Authority must always remain accountable—otherwise it becomes rule instead of representation.' },
  { id: 'P-036', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Continuous Consent', description: 'Governance must be continuously consented to by the people—not only at elections but at all times.', explanation: 'True consent is ongoing and may be withdrawn when violated.' },
  { id: 'P-037', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Voluntary Consent', description: 'Consent must be voluntary; coerced submission is not consent and produces illegitimate authority.', explanation: 'Forced compliance is tyranny—obedience without free choice carries no moral obligation.' },
  { id: 'P-038', category: 'Delegated Authority & Consent', weight: 0.9, name: 'True Representation', description: 'Representation must reflect the will of the people, not override it.', explanation: 'Representatives do not rule—they carry out the instructions of the people who delegated authority.' },
  { id: 'P-039', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Dependent Authority', description: 'No agent of governance may claim authority independent of the people.', explanation: 'No official can possess power greater than that allowed by the people.' },
  { id: 'P-040', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Fiduciary Trust', description: 'Governance is a fiduciary trust; those who administer it must act solely on behalf of those who delegate authority.', explanation: 'Public office is a position of duty and responsibility, not privilege or power.' },
  { id: 'P-041', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Adversarial Governance', description: 'When governance acts without the consent of the governed, it becomes an adversary of the people and violates natural law.', explanation: 'Authority without consent turns into domination and must be opposed.' },
  { id: 'P-042', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Specific Delegation', description: 'Delegation of authority must always be specific and limited, not assumed or implied.', explanation: 'Undefined power is dangerous—authority must be clearly restricted to prevent abuse.' },
  { id: 'P-043', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Void Authority', description: 'Any claim of authority beyond rightful delegation is null and void.', explanation: 'Usurped power carries no moral or legal force and should not be obeyed.' },
  { id: 'P-044', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Transparency', description: 'Governance must operate openly and transparently so that delegation remains accountable.', explanation: 'Hidden authority is illegitimate authority—secrecy is the tool of corruption.' },
  { id: 'P-045', category: 'Delegated Authority & Consent', weight: 0.9, name: 'Right to Withdraw', description: 'The people have the unchallengeable right to withdraw or redirect delegated authority at any time.', explanation: 'Power remains permanently with the people, who retain the right to correct governance at all times.' },

  // Category 4: Limits of Delegated Power
  { id: 'P-046', category: 'Limits of Delegated Power', weight: 0.95, name: 'Restrained Power', description: 'Delegated power must always be restrained—unrestricted power leads to tyranny.', explanation: 'Any power that is not controlled will eventually be abused.' },
  { id: 'P-047', category: 'Limits of Delegated Power', weight: 0.95, name: 'No Control of Protected', description: 'Governance must never control what it is only meant to protect.', explanation: 'The role of governance is protection, not domination—guardians must not become masters.' },
  { id: 'P-048', category: 'Limits of Delegated Power', weight: 0.95, name: 'Express Delegation', description: 'No level of governance may assume powers not expressly delegated to it.', explanation: 'Authority must be proven, not assumed—power taken without permission is usurpation.' },
  { id: 'P-049', category: 'Limits of Delegated Power', weight: 0.95, name: 'Distributed Power', description: 'Governance must not centralize power; power must remain distributed to prevent domination.', explanation: 'Centralized power threatens freedom—local authority protects it.' },
  { id: 'P-050', category: 'Limits of Delegated Power', weight: 0.95, name: 'Moral Law Supremacy', description: 'Governance must never violate moral law, even if commanded by majority vote or emergency.', explanation: 'Right and wrong are not determined by popularity or crisis—moral truth is unchanging.' },
  { id: 'P-051', category: 'Limits of Delegated Power', weight: 0.95, name: 'Emergency Limits', description: 'Emergency powers must never override rights.', explanation: 'Crises are often used to justify tyranny—rights do not disappear in emergencies.' },
  { id: 'P-052', category: 'Limits of Delegated Power', weight: 0.95, name: 'Invalid Laws', description: 'Any law that violates rights is invalid and must not be obeyed.', explanation: 'Unjust laws are not laws at all—they are acts of force and must be rejected.' },
  { id: 'P-053', category: 'Limits of Delegated Power', weight: 0.95, name: 'No Thought Control', description: 'Governance has no right to control thought, belief, communication, movement, or peaceful association.', explanation: 'Freedom of conscience and expression are beyond the reach of political authority.' },
  { id: 'P-054', category: 'Limits of Delegated Power', weight: 0.95, name: 'Privacy', description: 'Privacy is essential to freedom; governance has no authority to monitor citizens without due cause.', explanation: 'Mass surveillance is a form of control used by oppressive regimes.' },
  { id: 'P-055', category: 'Limits of Delegated Power', weight: 0.95, name: 'No Compulsion', description: 'Governance must never compel speech, belief, medical decisions or bodily compliance.', explanation: 'Human beings have absolute jurisdiction over their own bodies and minds.' },
  { id: 'P-056', category: 'Limits of Delegated Power', weight: 0.95, name: 'Safety vs Freedom', description: 'Safety cannot be used as a justification to eliminate freedom.', explanation: 'Liberty must never be sacrificed for comfort, fear, or false promises of security.' },
  { id: 'P-057', category: 'Limits of Delegated Power', weight: 0.95, name: 'Peaceful Action', description: 'Governance cannot lawfully prevent peaceful moral action.', explanation: 'People remain free to act according to conscience so long as they do not violate others’ rights.' },
  { id: 'P-058', category: 'Limits of Delegated Power', weight: 0.95, name: 'Clear Laws', description: 'Laws must be few, clear, and just—complex law is a tool of control.', explanation: 'When law becomes confusing and excessive, it becomes a weapon against freedom.' },
  { id: 'P-059', category: 'Limits of Delegated Power', weight: 0.95, name: 'Resistance to Excess', description: 'When delegated power exceeds limits, it must be resisted.', explanation: 'Obedience to unlawful authority is not a virtue—resistance to tyranny is a duty.' },

  // Category 5: Moral Law, Justice & Use of Force
  { id: 'P-060', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Alignment with Moral Law', description: 'All human law must align with moral law; when law contradicts morality, it becomes corruption, not justice.', explanation: 'Law only has authority when it protects what is right—when it violates truth, it loses legitimacy.' },
  { id: 'P-061', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Purpose of Law', description: 'The purpose of law is not to control people but to prevent and punish injustice.', explanation: 'Law exists to defend rights—not to regulate peaceful behavior.' },
  { id: 'P-062', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Defensive Force Only', description: 'No person or governance body may initiate force—force may only be used defensively.', explanation: 'Force is justified only to stop aggression; using force first is oppression.' },
  { id: 'P-063', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Immoral Laws Illegal', description: 'Any law that requires immoral action is itself illegal and must not be enforced.', explanation: 'No one is obligated to obey a law that violates conscience or natural law.' },
  { id: 'P-064', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Compelled Wrongdoing', description: 'No person may be compelled to support or participate in wrongdoing by command of governance or majority vote.', explanation: 'Moral responsibility cannot be transferred—each person is accountable for their actions.' },
  { id: 'P-065', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Imposed Beliefs', description: 'Force must never be used to impose belief, ideology, or political will onto others.', explanation: 'Truth requires no coercion—only lies need force to survive.' },
  { id: 'P-066', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Unlawful Coercion', description: 'Coercion disguised as law remains coercion and is unlawful.', explanation: 'Calling something “law” does not make it just—false authority must be rejected.' },
  { id: 'P-067', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Equal Treatment', description: 'Justice requires equal treatment before the law; there can be no favoritism or political exemptions.', explanation: 'When the law does not apply equally to all, it becomes a weapon of power.' },
  { id: 'P-068', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Punishment Limits', description: 'Punishment must be applied only to those who commit aggression or injustice; peaceful behavior must never be criminalized.', explanation: 'A victimless action is not a crime—criminalizing harmless people is tyranny.' },
  { id: 'P-069', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Social Engineering Law', description: 'Law cannot rightfully enforce charity, equality of outcome, or social change—justice protects rights, it does not create policies.', explanation: 'Forced fairness and forced giving are forms of theft, not virtue.' },
  { id: 'P-070', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Objective Law', description: 'Law must be objective, predictable, and rooted in truth; arbitrary enforcement is a form of tyranny.', explanation: 'When the law is applied unevenly, it becomes a tool of control instead of justice.' },
  { id: 'P-071', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'Judging the Law', description: 'The people retain the right to judge the justice of law itself—not only the actions of individuals.', explanation: 'Laws must answer to truth—not simply demand blind obedience.' },
  { id: 'P-072', category: 'Moral Law, Justice & Use of Force', weight: 0.9, name: 'No Victimless Crimes', description: 'Governance must never create crimes without victims; victimless actions are outside its moral jurisdiction.', explanation: 'Laws should prevent harm—not restrict freedom.' },

  // Category 6: Property, Economy & No Legal Plunder
  { id: 'P-073', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Property Rights', description: 'The right to property is inseparable from the right to life and liberty.', explanation: 'A person who cannot own and control the fruits of their labor is not truly free.' },
  { id: 'P-074', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Ownership of Labor', description: 'What a person produces through honest labor rightfully belongs to them alone.', explanation: 'No person or institution has a moral claim over another person’s earnings.' },
  { id: 'P-075', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'No Unconsented Taking', description: 'No person or institution may take the property of another without consent—this includes governance.', explanation: 'Theft is immoral whether done by an individual, a group, or a government.' },
  { id: 'P-076', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Seizure Limits', description: 'Property cannot be seized, redistributed, or controlled by governance except as a just consequence of crime or contract violation.', explanation: 'The only legitimate reason to take property is to make restitution for harm or fraud.' },
  { id: 'P-077', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'No Forced Charity', description: 'Forced charity is not charity—it is theft disguised as compassion.', explanation: 'Charity must be voluntary to be moral; forced giving is coercion.' },
  { id: 'P-078', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Economic Freedom', description: 'Economic freedom requires voluntary exchange; no one may be compelled to fund the desires of others.', explanation: 'Redistribution of wealth by force violates property rights and individual liberty.' },
  { id: 'P-079', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'No Legal Plunder', description: 'Legal plunder—using law to take property from one person to give to another—is immoral and unlawful.', explanation: 'Justice cannot exist when government is allowed to steal through taxation or regulation.' },
  { id: 'P-080', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Limited Taxation', description: 'Taxation must never exceed what is necessary to perform the strictly limited functions authorized by the people.', explanation: 'Excessive taxation is legalized theft and leads to economic slavery.' },
  { id: 'P-081', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Responsibility and Prosperity', description: 'A society that rewards idleness or punishes productivity destroys personal responsibility and prosperity.', explanation: 'Economic policies must encourage work, not dependence.' },
  { id: 'P-082', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'True Prosperity', description: 'True prosperity is created by free individuals through productive work—not by governance programs.', explanation: 'Government does not create wealth; it only redistributes what others create.' },
  { id: 'P-083', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Sound Money', description: 'Sound money is essential to freedom; manipulation of money by governance is economic tyranny.', explanation: 'Inflation, debt slavery, and currency control are forms of theft through deception.' },
  { id: 'P-084', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Free Markets', description: 'No governance body has the authority to control markets, dictate prices, or interfere with voluntary trade.', explanation: 'Economic control leads to corruption and destroys innovation.' },
  { id: 'P-085', category: 'Property, Economy & No Legal Plunder', weight: 0.85, name: 'Public Funds Usage', description: 'Public funds must be used only for legitimate protective functions—not for redistribution, favoritism, or foreign gifting.', explanation: 'Taxes must serve the people who pay them—not special interests or foreign agendas.' },

  // Category 7: Duty, Responsibility & Virtue of Free People
  { id: 'P-086', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Personal Responsibility', description: 'Freedom requires personal responsibility; no free society can survive without it.', explanation: 'When people refuse responsibility, they invite control—and governance expands to dominate their lives.' },
  { id: 'P-087', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Moral Accountability', description: 'Every person is morally accountable for their own choices and outcomes.', explanation: 'Freedom and accountability cannot be separated; personal responsibility is essential to liberty.' },
  { id: 'P-088', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'No Claim on Others', description: 'No one has a claim on the life, labor, or property of another.', explanation: 'Free people do not live at the expense of others—forced dependency is immoral.' },
  { id: 'P-089', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Self-Reliance', description: 'Self-reliance is essential to liberty; dependence breeds servitude.', explanation: 'The more people rely on government instead of themselves, the less freedom they retain.' },
  { id: 'P-090', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Moral Preservation', description: 'A moral people, not laws alone, preserve freedom.', explanation: 'Without virtue, laws become useless—corrupt people will always find ways to corrupt systems.' },
  { id: 'P-091', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Civic Duty', description: 'Civic duty belongs to everyone—freedom demands participation, not spectatorship.', explanation: 'If people do not actively govern themselves, they will be governed by those who seek control.' },
  { id: 'P-092', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Eternal Vigilance', description: 'Eternal vigilance is required to prevent tyranny; people must monitor power constantly.', explanation: 'Freedom is lost when people become complacent or distracted.' },
  { id: 'P-093', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Courage Against Oppression', description: 'Cowardice invites oppression; courage is required to resist injustice.', explanation: 'Tyranny succeeds when good people remain silent.' },
  { id: 'P-094', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Defense of Truth', description: 'The truth must be defended even when it is unpopular—especially then.', explanation: 'Lies gain power when truth is abandoned in the name of comfort or fear.' },
  { id: 'P-095', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Principle Over Prosperity', description: 'Prosperity must never replace principle; comfort is the enemy of courage.', explanation: 'A society that values safety and luxury over honor will surrender freedom to protect comfort.' },
  { id: 'P-096', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Guarding Power', description: 'Free people do not beg for power—they guard it.', explanation: 'Freedom is not granted—it is preserved through vigilance, strength, and conviction.' },
  { id: 'P-097', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Virtue and Freedom', description: 'A nation that abandons virtue will lose freedom, even if it still has laws.', explanation: 'Moral decay leads to corruption and eventually totalitarian rule.' },
  { id: 'P-098', category: 'Duty, Responsibility & Virtue of Free People', weight: 0.8, name: 'Character Over Corruption', description: 'A free society must choose character over corruption, truth over propaganda, and duty over ease.', explanation: 'Freedom survives only when people live with integrity and reject lies.' },

  // Category 8: Local Sovereignty & Decentralized Power
  { id: 'P-099', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Local Control', description: 'All authority begins with the people and must remain under their direct control at the local level.', explanation: 'Power is safest closest to the people—local authority protects liberty better than centralized power.' },
  { id: 'P-100', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Subsidiarity', description: 'The smallest and most local governing unit capable of resolving an issue should handle it—never a distant authority.', explanation: 'Local governance ensures accountability and prevents outside interference in community decisions.' },
  { id: 'P-101', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Resistance to Centralization', description: 'Centralization of power is a threat to liberty and must always be resisted.', explanation: 'History proves that concentrated power always leads to oppression.' },
  { id: 'P-102', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Local Self-Governance', description: 'Local self-governance is superior to national or global control because it keeps power accountable to the people it affects.', explanation: 'People have a right to direct their own lives without outside rulers imposing control.' },
  { id: 'P-103', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'No Central Overrule', description: 'No central authority has the right to overrule local decisions made by the people unless rights are being violated.', explanation: 'Higher levels of government may not interfere simply because they disagree—only to stop injustice.' },
  { id: 'P-104', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Service of State', description: 'State, provincial, or regional governance exists to serve local communities—not to dominate them.', explanation: 'Larger governing bodies are administrative, not sovereign over the people.' },
  { id: 'P-105', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Subordinate Nation', description: 'National government must be subordinate to the people and remain limited to strictly defined functions.', explanation: 'National power must be narrow and controlled—otherwise it becomes a tool of centralized tyranny.' },
  { id: 'P-106', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'No Foreign Delegation', description: 'No level of governance may delegate authority to foreign or unelected global institutions.', explanation: 'Sovereignty cannot be transferred without destroying self-government.' },
  { id: 'P-107', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Unalienable Self-Governance', description: 'The people retain the permanent and unalienable right to self-governance, regardless of any political agreement or union.', explanation: 'Rights cannot be negotiated away—not by treaty, constitution, or political alliance.' },
  { id: 'P-108', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Decentralized Accountability', description: 'When governance is decentralized, accountability increases and corruption decreases.', explanation: 'Dividing power protects liberty; concentrating power destroys it.' },
  { id: 'P-109', category: 'Local Sovereignty & Decentralized Power', weight: 0.9, name: 'Dispersion of Power', description: 'Concentration of decision-making power is the foundation of tyranny; dispersion of power is the foundation of liberty.', explanation: 'Authority must always flow outward to the people—not downward from elites.' },

  // Category 9: Patterns of Oppression & Governance Abuse
  { id: 'P-110', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'False Benevolence', description: 'Tyranny begins when governance claims power “for the good of the people” while violating their rights.', explanation: 'Oppression is almost always disguised as protection or public benefit.' },
  { id: 'P-111', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Illegitimate Authority', description: 'Any authority that places itself above the people becomes illegitimate and dangerous.', explanation: 'When those in power believe they are rulers instead of servants, tyranny has already begun.' },
  { id: 'P-112', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Gradual Erosion', description: 'Rights are most often lost gradually through small violations justified as “temporary” or “necessary.”', explanation: 'Freedom is usually destroyed step by step—not all at once.' },
  { id: 'P-113', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Emergency Tyranny', description: 'Emergency powers are the fastest path to tyranny; they must never override rights.', explanation: 'Rights are often suspended during crises, which is when they are needed most.' },
  { id: 'P-114', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Censorship', description: 'Censorship is always used to protect authority, not truth.', explanation: 'A government that suppresses speech is admitting it cannot win an honest debate.' },
  { id: 'P-115', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Propaganda', description: 'Propaganda replaces truth in corrupt societies; emotional manipulation replaces logic.', explanation: 'When emotions are used to override facts, people are being manipulated, not informed.' },
  { id: 'P-116', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Fear of Transparency', description: 'A government that fears transparency is already at war with its people.', explanation: 'Secrecy protects corruption; transparency protects liberty.' },
  { id: 'P-117', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Information Control', description: 'Control of information is control of the people.', explanation: 'When only one narrative is allowed, the people are no longer free.' },
  { id: 'P-118', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Punishing Dissent', description: 'When questioning authority is punished, authority has become criminal.', explanation: 'Legitimate authority welcomes questions; tyranny punishes them.' },
  { id: 'P-119', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Manufactured Crises', description: 'False crises are often manufactured to justify permanent increases in state power.', explanation: 'Governments often create or exaggerate problems to justify taking more power.' },
  { id: 'P-120', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Forced Compliance', description: 'Forced compliance—medical, financial, ideological, or digital—is a violation of human sovereignty.', explanation: 'No person should be forced to violate their conscience or bodily integrity to participate in society.' },
  { id: 'P-121', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Duty to Resist', description: 'When law becomes a tool of power instead of justice, resistance becomes a moral duty.', explanation: 'Following unjust laws is an act of complicity, not virtue.' },
  { id: 'P-122', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Systemic Theft', description: 'A system that permits “legal plunder” becomes a system of organized theft.', explanation: 'When government steals from some to give to others, it corrupts the entire society.' },
  { id: 'P-123', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Division for Control', description: 'All oppressive regimes divide the people against each other to maintain control.', explanation: 'Unity threatens tyranny; division protects it.' },
  { id: 'P-124', category: 'Patterns of Oppression & Governance Abuse', weight: 0.9, name: 'Disguised Tyranny', description: 'Tyranny always disguises itself as safety, equality, progress, or moral virtue.', explanation: 'Evil rarely presents itself as evil; it presents itself as a necessary good.' },

  // Category 10: Restoration of the People's Authority
  { id: 'P-125', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Correction of Governance', description: 'When governance violates rights, it loses legitimacy and must be corrected by the people.', explanation: 'The people have a duty to fix broken governance.' },
  { id: 'P-126', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Right to Reform', description: 'The people have the absolute right to reform, limit, or abolish any governing structure that becomes destructive to liberty.', explanation: 'Institutions serve people, not the other way around.' },
  { id: 'P-127', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Restoring Purpose', description: 'Restoring liberty begins with reasserting the original purpose of governance: the protection of rights only.', explanation: 'Governance must return to its core mission of protection.' },
  { id: 'P-128', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Repeal of Injustice', description: 'Unjust laws must be repealed; lawful resistance begins by refusing to enforce or comply with injustice.', explanation: 'Bad laws must be removed, not just ignored.' },
  { id: 'P-129', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Decentralization Cure', description: 'Decentralization is the cure for oppression—power must be returned to the local level and ultimately to the people.', explanation: 'Power must be broken up and returned to the people.' },
  { id: 'P-130', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Restoring Truth', description: 'Truth must be restored to public life—propaganda must be exposed and removed from governance.', explanation: 'Honesty is the first step to restoration.' },
  { id: 'P-131', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Transparent Authority', description: 'All public authority must be made transparent and accountable—hidden power is corrupt power.', explanation: 'Everything done in the public name must be public knowledge.' },
  { id: 'P-132', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Fixed Limits', description: 'Governance must be bound by fixed moral and constitutional limits that cannot be violated by emergency or majority rule.', explanation: 'Limits must be unbreakable to be effective.' },
  { id: 'P-133', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Economic Restoration', description: 'Economies must be freed from centralized control; prosperity must be restored through voluntary exchange and labor.', explanation: 'Free markets are essential for free people.' },
  { id: 'P-134', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Sound Money Protection', description: 'Sound money and private property must be protected to prevent economic enslavement.', explanation: 'Money must be honest and stable.' },
  { id: 'P-135', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Reclaiming Voice', description: 'The people must reclaim their voice through lawful, verifiable voting and direct civic participation.', explanation: 'The people must be heard, not just managed.' },
  { id: 'P-136', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Non-Negotiable Rights', description: 'Rights must be non-negotiable in law—codified protection must prevent future abuses of power.', explanation: 'Rights are not bargaining chips.' },
  { id: 'P-137', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'No Unelected Governance', description: 'No unelected authority—foreign or domestic—may ever govern a free people.', explanation: 'Only those chosen by the people may govern the people.' },
  { id: 'P-138', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'National Sovereignty', description: 'National sovereignty must never be surrendered to global organizations or treaties that violate rights.', explanation: 'A nation must govern itself to remain free.' },
  { id: 'P-139', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Moral Courage', description: 'Restoration is not achieved through violence—but through moral courage, unity, and lawful reclamation of authority.', explanation: 'True change comes from standing for truth, not destroying others.' },
  { id: 'P-140', category: 'Restoration of the People\'s Authority', weight: 0.95, name: 'Future Vigilance', description: 'Future generations must be trained to recognize tyranny early so liberty never again falls to corruption.', explanation: 'Education is the best defense against future tyranny.' },

  // Category 11: The Represent Model of Governance
  { id: 'P-141', category: 'The Represent Model of Governance', weight: 0.9, name: 'People as Authority', description: 'The people are the permanent authority in governance; all officials are temporary facilitators of their will.', explanation: 'Officials work for the people, not the other way around.' },
  { id: 'P-142', category: 'The Represent Model of Governance', weight: 0.9, name: 'Continuous Governance', description: 'Governance must be continuous—not episodic—and reflect the ongoing will of the people.', explanation: 'Democracy is not a one-day event; it is a daily responsibility.' },
  { id: 'P-143', category: 'The Represent Model of Governance', weight: 0.9, name: 'Accountable Representation', description: 'Representation must be verifiable, accountable, and recallable at any time—not only at elections.', explanation: 'Representatives must answer to the people every day.' },
  { id: 'P-144', category: 'The Represent Model of Governance', weight: 0.9, name: 'Principled Decisions', description: 'Governance decisions must be rooted in first principles—not emotional manipulation, propaganda, or party loyalty.', explanation: 'Decisions must be based on truth and principle, not politics.' },
  { id: 'P-145', category: 'The Represent Model of Governance', weight: 0.9, name: 'Traceable Consent', description: 'Every public decision must be traceable to the consent of the governed through transparent civic mechanisms.', explanation: 'We must be able to see where the authority for every decision comes from.' },
  { id: 'P-146', category: 'The Represent Model of Governance', weight: 0.9, name: 'Identity Protection', description: 'Identity in governance must be protected from fraud; only real verified people may participate in public authority.', explanation: 'Governance belongs to real people, not bots or fake accounts.' },
  { id: 'P-147', category: 'The Represent Model of Governance', weight: 0.9, name: 'Digital Sovereignty', description: 'Digital governance must defend sovereignty—technology must serve freedom, not control.', explanation: 'Technology should empower people, not enslave them.' },
  { id: 'P-148', category: 'The Represent Model of Governance', weight: 0.9, name: 'Transparent Process', description: 'All public processes must be transparent—secrecy is the enemy of lawful governance.', explanation: 'Trust requires transparency.' },
  { id: 'P-149', category: 'The Represent Model of Governance', weight: 0.9, name: 'Locally Anchored', description: 'Governance must be locally anchored before nationalized, ensuring power never drifts away from the people.', explanation: 'Strong local roots prevent national tyranny.' },
  { id: 'P-150', category: 'The Represent Model of Governance', weight: 0.9, name: 'Respect for Choice', description: 'Good governance respects freedom of choice—it does not require uniformity, only mutual non-aggression.', explanation: 'Diversity of thought and lifestyle is a sign of freedom.' },
  { id: 'P-151', category: 'The Represent Model of Governance', weight: 0.9, name: 'Challengeable Power', description: 'Public power must always be provable, reviewable, and challengeable by the people.', explanation: 'Authority that cannot be questioned is tyranny.' },
  { id: 'P-152', category: 'The Represent Model of Governance', weight: 0.9, name: 'No Forced Compliance', description: 'No system may force compliance in order to participate in society; coercion is incompatible with legitimate governance.', explanation: 'Participation must be voluntary.' },
  { id: 'P-153', category: 'The Represent Model of Governance', weight: 0.9, name: 'Jurisdiction of Truth', description: 'Truth must have jurisdiction in governance; censorship is incompatible with public authority.', explanation: 'Facts must matter more than feelings or politics.' },
  { id: 'P-154', category: 'The Represent Model of Governance', weight: 0.9, name: 'Civic Education', description: 'A free people must be educated in how to govern themselves; civic truth must be continuously taught.', explanation: 'Knowledge is the fuel of freedom.' },
  { id: 'P-155', category: 'The Represent Model of Governance', weight: 0.9, name: 'Self-Governance', description: 'The highest form of governance is self-governance, and civic systems exist to support—not replace—human sovereignty.', explanation: 'The ultimate goal is for people to govern themselves.' }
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
